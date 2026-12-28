import type { InkAvatarPart, InkAvatarSpec } from "../utils/ink-avatar";
import { Agent } from "../utils/agent";

import { blend, circle, fromPath, type Shape } from "./shape";
import { draw, place, show, type Placement } from "./svg";
import { Ease, share, spring } from "./time";
import { trace } from "./trace";

export type Who = Pick<Agent, "color" | "eyes" | "name" | "rank" | "shape" | "wear">;
export const CHIEF: Who = { name: "Chief of Staff", rank: "chief" };

export interface Pose {
  lid: number;
  lift: number;
  pitch: number;
  squash: number;
  yaw: number;
}
/** Where the head points from a moment on, held until the next key. */
export type Glance = [at: number, yaw: number, pitch: number];

export interface Act {
  /** 0 is white ink, 1 is the agent's own colour, grown from the middle out. */
  color?: number;
  /** 0 is a round drop as wide as the avatar, 1 is its silhouette. */
  form?: number;
  /** 0 is a blank drop, 1 has both eyes open. */
  open?: number;
  opacity?: number;
  pose?: Partial<Pose>;
  /** Stands in for the silhouette while the ink still moves, in the avatar's 32 units. */
  shape?: Shape;
  size: number;
  x: number;
  y: number;
}
export interface Actor {
  act: (act: Act) => void;
  node: SVGGElement;
  silhouette: Shape;
}

const DEGREE = Math.PI / 180;

export const glance = (keys: Glance[], now: number, rate = 14): { pitch: number; yaw: number } => {
  let [yaw, pitch] = [keys[0]?.[1] ?? 0, keys[0]?.[2] ?? 0];
  for (const [index, [at, toYaw, toPitch]] of keys.entries()) {
    if (now <= at) break;
    const left = Math.exp(-rate * (Math.min(now, keys[index + 1]?.[0] ?? now) - at));
    yaw = toYaw + (yaw - toYaw) * left;
    pitch = toPitch + (pitch - toPitch) * left;
  }
  return { pitch, yaw };
};

export const hop = (elapsed: number, height: number): Pick<Pose, "lift" | "squash"> => {
  if (elapsed < 0 || elapsed > 1) return { lift: 0, squash: 0 };
  if (elapsed < 0.1) return { lift: 0, squash: -1.4 * elapsed };
  if (elapsed < 0.34) {
    const rise = (elapsed - 0.1) / 0.24;
    return { lift: height * Math.sin((rise * Math.PI) / 2), squash: 0.12 * (1 - rise) };
  }
  if (elapsed < 0.48) {
    const fall = (elapsed - 0.34) / 0.14;
    return { lift: height * (1 - fall ** 2), squash: 0.08 * fall };
  }
  const landed = elapsed - 0.48;
  return { lift: 0, squash: -0.16 * Math.exp(-9 * landed) * Math.cos(22 * landed) };
};

export const blink = (now: number, at: number): number => (now > at && now < at + 0.12 ? 0.08 : 1);

interface Spot {
  pitch: number;
  yaw: number;
}
interface Feature {
  face: [rx: number, ry: number];
  lift: number;
  middle: number;
  offset: number;
}

const project = ({ pitch, yaw }: Spot, { face: [rx, ry], lift, middle, offset }: Feature): Required<Placement> => {
  const [restYaw, restPitch] = [Math.asin(offset / rx), Math.asin(lift / ry)];
  const [a, b] = [yaw * DEGREE + restYaw, pitch * DEGREE + restPitch];
  return {
    angle: -(a / DEGREE) * Math.sin(b),
    scale: Math.max(0.04, Math.cos(a) / Math.cos(restYaw)),
    scaleY: Math.max(0.04, Math.cos(b) / Math.cos(restPitch)),
    x: 16 + rx * Math.sin(a) * Math.cos(b),
    y: middle - ry * Math.sin(b),
  };
};

interface Paint {
  body: string;
  eye: string;
  leaf: string;
  pupil: string;
  skin?: string;
  worn: Record<string, string>;
}
const shadeOf = (body: string): Paint["worn"] => ({
  dark: "light-dark(var(--ink), var(--canvas))",
  detail: `color-mix(in oklab, ${body} 76%, var(--canvas))`,
  object: `color-mix(in oklab, ${body} 50%, var(--ink))`,
});
const paintOf = (hue: Agent.Color): Paint => {
  const body = Agent.body(hue) ?? "var(--chief-edge)";
  const leaf = window.InkAvatar.leaf(hue) ?? body;
  const worn = shadeOf(body);
  const bright = { body, leaf, eye: "var(--chief-eye)", pupil: "var(--chief)", worn };
  if (hue === "ink") return { ...bright, skin: "var(--chief)" };
  if (hue.startsWith("#")) return bright;
  return { body, leaf, eye: "var(--canvas)", pupil: "var(--ink)", worn };
};

const partsOf = (who: Who) => {
  const { eyes, rig } = window.InkAvatar.spec;
  const look = window.InkAvatar.look(who.name, who.rank);
  const [shape, gaze] = [who.shape ?? look.shape, who.eyes ?? look.eyes];
  const [body, eye] = [window.InkAvatar.head(shape, who.wear), eyes[gaze]];
  if (!body || !eye) throw new Error(`Ink has no ${shape} silhouette with ${gaze} eyes`);
  return {
    body,
    eye,
    paint: paintOf(who.color ?? look.color),
    rig,
    worn: window.InkAvatar.parts(who.wear).filter(({ at }) => at["fill"] !== "body"),
  };
};

type Eye = InkAvatarSpec["eyes"][string];

const drawWhite = (parent: Element, { circle: r, path: d, rect }: Eye["white"]): void => {
  if (r) draw(parent, "circle", { r });
  if (d) draw(parent, "path", { d });
  if (!rect) return;
  const [width, height, rx] = rect;
  draw(parent, "rect", { height, rx, width, x: -width / 2, y: -height / 2 });
};

/** An odd pair has a right eye of its own. */
const eyeAt = (eye: Eye, offset: number): Pick<Eye, "pupil" | "white"> => (offset > 0 && eye.other) || eye;

interface Outfit {
  parts: InkAvatarPart[];
  shades: Paint["worn"];
  stand: [right: number, down: number];
}

const drawWorn = (parent: Element, { parts, shades, stand }: Outfit): SVGGElement => {
  const group = draw(parent, "g");
  const object = draw(group, "g", { "stroke-linejoin": "round", transform: `translate(${stand.join(" ")})` });
  for (const { at, tag } of parts) {
    const inks = { fill: at["fill"] ?? "object", stroke: at["stroke"] ?? "none" };
    draw(object, tag, { ...at, fill: shades[inks.fill] ?? "none", stroke: shades[inks.stroke] ?? "none" });
  }
  return group;
};

/** Ink's own avatar as a puppet, posed by hand frame by frame, since the real one only acts out its states. */
export const actor = (parent: Element, who: Who): Actor => {
  const { body, eye, paint, rig, worn } = partsOf(who);
  const silhouette = fromPath(body.path, { cx: 16, cy: 16, unit: 1 });
  const round = circle(15);

  const node = draw(parent, "g");
  const figure = draw(node, "g");
  const leaf = body.leaf ? draw(draw(figure, "g", { fill: paint.leaf }), "path", { d: body.leaf }) : undefined;
  const skin = draw(figure, "path", { fill: "var(--ink)" });
  const tints = [{ node: draw(figure, "path", { fill: paint.body }), reach: 1 }];
  if (paint.skin) tints.push({ node: draw(figure, "path", { fill: paint.skin }), reach: rig.edge });
  const whites = (eye.joined ? [0] : [-eye.offset, eye.offset]).map((offset) => {
    const group = draw(figure, "g", { fill: paint.eye });
    const isMirrored = eye.mirror && offset > 0;
    drawWhite(isMirrored ? draw(group, "g", { transform: "scale(-1 1)" }) : group, eyeAt(eye, offset).white);
    return { group, offset };
  });
  const pupils = (eye.single ? [0] : [-eye.offset, eye.offset]).map((offset) => {
    const group = draw(figure, "g", { fill: paint.pupil });
    draw(group, "circle", { cy: eye.pupilY ?? 0, r: eyeAt(eye, offset).pupil });
    return { group, offset };
  });
  const lenses = (body.lenses ?? []).map((offset) => {
    const ring = { fill: "none", r: rig.lens, stroke: paint.worn["object"] ?? "none", "stroke-width": 2 };
    return { node: draw(figure, "circle", ring), offset };
  });
  const wear = drawWorn(figure, { parts: worn, shades: paint.worn, stand: body.wear ?? [0, rig.wear] });

  const act = ({ color = 1, form = 1, open = 1, opacity = 1, pose = {}, shape, size, x, y }: Act): void => {
    show(node, opacity);
    if (opacity <= 0) return;
    const { lid = 1, lift = 0, pitch = 0, squash = 0, yaw = 0 } = pose;
    place(node, { scale: size / 32, x: x - size / 2, y: y - size / 2 });
    const lean = rig.lean * Math.sin(yaw * DEGREE);
    figure.setAttribute(
      "transform",
      `translate(0 ${-lift}) rotate(${lean} 16 ${body.base}) translate(16 ${body.base}) scale(${1 - squash * rig.squashWidth} ${1 + squash}) translate(-16 ${-body.base})`,
    );
    const whole = form >= 1 && !shape;
    const d = whole ? body.path : trace(shape ?? blend(round, silhouette, form));
    const at = whole ? "" : "translate(16 16)";
    skin.setAttribute("d", d);
    skin.setAttribute("transform", at);
    for (const { node: tint, reach } of tints) {
      const grown = Math.min(1, color) * reach;
      show(tint, grown > 0 ? 1 : 0);
      tint.setAttribute("d", d);
      tint.setAttribute(
        "transform",
        grown >= 1 ? at : `translate(16 16) scale(${grown})${whole ? " translate(-16 -16)" : ""}`,
      );
    }
    show(skin, color >= 1 ? 0 : 1);
    for (const top of [leaf, wear])
      top?.setAttribute("transform", `translate(16 16) scale(${open}) translate(-16 -16)`);
    const feature = { face: body.face, lift: body.lift ?? rig.eyeLift, middle: body.middle ?? 16 };
    for (const { group, offset } of whites) {
      show(group, open > 0 ? 1 : 0);
      const spot = project({ pitch, yaw }, { ...feature, offset });
      const width = 0.55 + 0.45 * open;
      place(group, { ...spot, scale: spot.scale * width, scaleY: spot.scaleY * Math.max(0.05, lid * open) });
    }
    for (const { node: lens, offset } of lenses) {
      show(lens, open);
      place(lens, project({ pitch, yaw }, { ...feature, offset }));
    }
    const lead = (turn: number): number => turn + rig.pupilLead * Math.sin(turn * DEGREE);
    for (const { group, offset } of pupils) {
      show(group, open * lid > 0.5 ? 1 : 0);
      place(group, project({ pitch: lead(pitch), yaw: lead(yaw) }, { ...feature, offset }));
    }
  };
  return { act, node, silhouette };
};

export const waking = (elapsed: number): Required<Pick<Act, "color" | "form" | "open">> => ({
  color: Ease.out(share(elapsed, 0.06, 0.34)),
  form: spring(elapsed, { damping: 0.5, hz: 2.4 }),
  open: elapsed > 0.12 ? spring(elapsed - 0.12, { damping: 0.55, hz: 3.4 }) : 0,
});
