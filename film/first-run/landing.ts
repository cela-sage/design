import type { Ink } from "../liquid";
import { circle } from "../shape";
import type { Stage } from "../stage";
import { draw, place, show } from "../svg";
import { Ease, mix, share, spring } from "../time";
import { readLine, setGlyph, setLine } from "../type";
import { BEAT, type Layout } from "./script";

export interface Landing {
  /** The real avatar on the finished screen. */
  face: { size: number; x: number; y: number };
  render: (now: number, inks: Ink[]) => void;
}

/** Act three. The second line flies into the real headline, and its full stop falls and opens into the button. */
export const land = (stage: Stage, root: HTMLElement, at: Layout): Landing => {
  const part = (name: string): HTMLElement | undefined =>
    root.querySelector<HTMLElement>(`[data-film="${name}"]`) ?? undefined;
  const parts = { face: part("face"), go: part("go"), lead: part("lead"), name: part("name"), title: part("title") };
  const frame = stage.svg.getBoundingClientRect();
  const scale = frame.width / stage.width || 1;
  const box = (node: Element | undefined) => {
    const rect = node?.getBoundingClientRect() ?? new DOMRect(frame.x, frame.y, 0, 0);
    return {
      height: rect.height / scale,
      width: rect.width / scale,
      x: (rect.left - frame.left + rect.width / 2) / scale,
      y: (rect.top - frame.top + rect.height / 2) / scale,
    };
  };
  const face = box(parts.face);
  const button = parts.go?.querySelector("a, button") ?? undefined;
  const go = box(button);
  const corner = button ? (Number.parseFloat(getComputedStyle(button).borderRadius) || 0) / stage.unit : 0;
  const spots = parts.title ? readLine(parts.title, stage) : [];
  const [{ size, y: baseline } = { size: 60, y: 480 }] = spots;

  const flying = draw(stage.front, "g");
  const flyClip = draw(stage.defs, "clipPath", { id: `${stage.uid}-second` });
  draw(flyClip, "rect", { height: at.line.size * 1.02, width: at.width, y: at.line.baseline - at.line.size * 0.78 });
  const line = setLine(flying, "an organization out.", { cx: at.middle, ...at.line });
  const homes = spots.slice(-line.length);

  const rising = draw(stage.front, "g", { "clip-path": `url(#${stage.uid}-title)` });
  const riseClip = draw(stage.defs, "clipPath", { id: `${stage.uid}-title` });
  draw(riseClip, "rect", { height: size * 1.06, width: at.width, y: baseline - size * 0.8 });
  const opening = spots
    .slice(0, -line.length)
    .map(({ cx, glyph }) => ({ cx, node: setGlyph(rising, glyph, { size }) }));
  const pill = draw(stage.front, "rect", { fill: "var(--ink)" });

  const reveal = (node: HTMLElement | undefined, opacity: number): void => {
    if (!node) return;
    node.style.opacity = String(opacity);
    node.style.visibility = opacity > 0 ? "visible" : "hidden";
  };

  const render = (now: number, inks: Ink[]): void => {
    if (now >= BEAT.end) {
      for (const node of Object.values(parts)) {
        node?.style.removeProperty("opacity");
        node?.style.removeProperty("visibility");
      }
      return;
    }
    let stop = { x: at.middle, y: 0 };
    flying.setAttribute("clip-path", now > BEAT.push - 0.1 ? "none" : `url(#${stage.uid}-second)`);
    for (const [index, letter] of line.entries()) {
      const rise = spring(now - BEAT.second - 0.026 * index, { damping: 0.82, hz: 1.9 });
      const home = homes[index] ?? { cx: letter.cx, size: at.line.size, y: at.line.baseline };
      const travel = Ease.inOut(share(now, BEAT.push + 0.1 + 0.006 * index, 0.78));
      stop = {
        x: mix(letter.cx, home.cx, travel),
        y: mix(at.line.baseline + at.line.size * (1 - rise), home.y, travel),
      };
      show(letter.node, now > BEAT.second ? 1 : 0);
      place(letter.node, { scale: mix(1, home.size / at.line.size, travel), ...stop });
    }
    for (const [index, { cx, node }] of opening.entries()) {
      const rise = spring(now - BEAT.push - 0.42 - 0.016 * index, { damping: 0.9, hz: 2.2 });
      place(node, { x: cx, y: baseline + size * 1.1 * (1 - rise) });
    }

    const fall = share(now, BEAT.full, 0.3);
    if (now > BEAT.full - 0.12 && fall < 1) {
      inks.push({
        angle: Math.PI / 2,
        goo: 14,
        shape: circle(mix(3, 8, Ease.out(share(now, BEAT.full - 0.12, 0.2)))),
        stretch: 1 + 1.6 * fall * (1 - fall),
        x: mix(stop.x, go.x, Ease.inOut(fall)),
        y: mix(stop.y - 4, go.y, fall ** 2),
      });
    }
    const open = spring(now - BEAT.full - 0.28, { damping: 0.7, hz: 2.6 });
    const [width, height] = [mix(16, go.width, open), mix(16, go.height, Math.min(1.12, open * 1.25))];
    show(pill, now > BEAT.full + 0.28 ? 1 : 0);
    pill.setAttribute("width", String(width));
    pill.setAttribute("height", String(height));
    pill.setAttribute("rx", String(Math.min(height / 2, mix(8, corner, open))));
    pill.setAttribute("x", String(go.x - width / 2));
    pill.setAttribute("y", String(go.y - height / 2));

    reveal(parts.title, 0);
    reveal(parts.face, 0);
    reveal(parts.name, Ease.out(share(now, BEAT.name, 0.45)));
    reveal(parts.lead, Ease.out(share(now, BEAT.full + 0.12, 0.45)));
    reveal(parts.go, share(now, BEAT.full + 0.42, 0.18));
  };
  return { face: { ...face, size: face.width }, render };
};
