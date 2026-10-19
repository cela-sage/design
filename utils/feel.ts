import { prefersReducedMotion, shake } from "./motion";
import { DURATION, EASE_CSS } from "./motion-tokens.gen";

export declare namespace Feel {
  export type Overlay = "tip" | "popover" | "toast" | "island" | "drawer";
  export type Pose = "control" | "mark";
  export interface Beat {
    event?: Event;
    hold?: number;
    onFollow?: () => void;
    onHit?: () => void;
    pose?: Pose;
    sparks?: number;
    sparksFrom?: Element;
  }
  export interface Launch {
    after?: () => void;
    event?: Event;
    onLaunch?: () => void;
  }
  export interface Sparks {
    count?: number;
    event?: Event;
    radius?: number;
    travel?: number;
  }
  export interface Fly {
    duration?: number;
    event?: Event;
    onArrive?: () => void;
  }
}

interface Play {
  duration: number;
  easing?: string;
  fill?: FillMode;
  frames: Keyframe[];
}

const EXIT_RATIO = 0.7;
const ECHOES = 4;
const ECHO_LAG = 0.06;

const POSES: Record<Feel.Pose, [wind: string, hit: string]> = {
  control: ["translateX(-2px) scale(.96)", "translateX(2px) scale(1.02)"],
  mark: ["scale(.75)", "scale(1.25)"],
};

const WEIGHTS: Record<Feel.Overlay, { ease: string; enter: number; from: string; solid?: boolean }> = {
  drawer: { ease: EASE_CSS.drawer, enter: DURATION.slow, from: "translateX(100%)", solid: true },
  island: { ease: EASE_CSS.drawer, enter: DURATION.base, from: "scale(.95)" },
  popover: { ease: EASE_CSS.out, enter: DURATION.fast, from: "scale(.96)" },
  tip: { ease: EASE_CSS.out, enter: DURATION.press, from: "translateY(4px)" },
  toast: { ease: EASE_CSS.out, enter: DURATION.moderate, from: "translateY(8px)" },
};

function play(el: Element, { duration, easing = EASE_CSS.out, fill = "none", frames }: Play): Promise<void> {
  return el.animate(frames, { duration, easing, fill }).finished.then(
    () => {},
    () => {},
  );
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function settle(el: Element): void {
  for (const animation of el.getAnimations()) animation.cancel();
}

function layer(): HTMLElement {
  const existing = document.getElementById("cela-feel-layer");
  if (existing) return existing;
  const created = document.createElement("div");
  created.id = "cela-feel-layer";
  created.className = "feel-layer";
  created.setAttribute("aria-hidden", "true");
  document.body.append(created);
  return created;
}

function quiet(event?: Event): boolean {
  if (prefersReducedMotion()) return true;
  if (!event) return false;
  if (event instanceof KeyboardEvent || event.type === "submit") return true;
  // A click the keyboard synthesised carries no click count.
  return event instanceof MouseEvent && event.type === "click" && event.detail === 0;
}

function pop(el: Element, { event }: { event?: Event } = {}): Promise<void> {
  if (quiet(event)) return Promise.resolve();
  return play(el, {
    duration: DURATION.fast,
    frames: [{ transform: "scale(.6)" }, { offset: 0.6, transform: "scale(1.12)" }, { transform: "none" }],
  });
}

function sparks(el: Element, { count = 6, event, radius, travel = 12 }: Feel.Sparks = {}): void {
  if (quiet(event)) return;
  const box = el.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const rx = (radius ?? box.width / 2) + 3;
  const ry = (radius ?? box.height / 2) + 3;
  const host = layer();
  for (let i = 0; i < count; i++) {
    // Alternate a small tilt so the ring reads as thrown, not as a clock face.
    const angle = -90 + (360 / count) * i + (i % 2 ? 9 : -9);
    const rad = (angle * Math.PI) / 180;
    const spark = document.createElement("i");
    spark.className = "feel-spark";
    spark.style.left = `${x + Math.cos(rad) * rx}px`;
    spark.style.top = `${y + Math.sin(rad) * ry}px`;
    host.append(spark);
    void play(spark, {
      duration: DURATION.burst,
      fill: "forwards",
      frames: [
        { opacity: 1, transform: `rotate(${angle}deg) translateX(0) scaleX(1)` },
        { opacity: 0, transform: `rotate(${angle}deg) translateX(${travel}px) scaleX(.2)` },
      ],
    }).then(() => spark.remove());
  }
}

const squashing = new WeakMap<Element, Animation>();

function squash(icon: Element): () => void {
  if (prefersReducedMotion()) return () => {};
  squashing.get(icon)?.cancel();
  const squashIn = icon.animate([{ transform: "none" }, { transform: "scale(.85)" }], {
    duration: DURATION.windup,
    easing: EASE_CSS.windup,
    fill: "forwards",
  });
  squashing.set(icon, squashIn);
  let released = false;
  return () => {
    if (released) return;
    released = true;
    // A quick tap lifts before the squash lands, so the pop back waits for it.
    squashIn.finished.then(
      () => {
        if (squashing.get(icon) !== squashIn) return;
        squashing.delete(icon);
        squashIn.cancel();
        void play(icon, {
          duration: DURATION.settle,
          frames: [{ transform: "scale(.85)" }, { offset: 0.6, transform: "scale(1.08)" }, { transform: "none" }],
        });
      },
      () => {},
    );
  };
}

async function beat(
  part: Element,
  { event, hold = DURATION.hold, onFollow, onHit, pose = "control", sparks: count = 0, sparksFrom }: Feel.Beat = {},
): Promise<void> {
  if (quiet(event)) {
    onHit?.();
    onFollow?.();
    return;
  }
  const [wind, hit] = POSES[pose];
  await play(part, {
    duration: DURATION.windup,
    easing: EASE_CSS.windup,
    fill: "forwards",
    frames: [{ transform: "none" }, { transform: wind }],
  });
  await play(part, { duration: DURATION.release, fill: "forwards", frames: [{ transform: wind }, { transform: hit }] });
  onHit?.();
  await wait(hold);
  const followThrough = play(part, {
    duration: DURATION.follow,
    fill: "forwards",
    frames: [{ transform: hit }, { transform: "none" }],
  });
  if (count) sparks(sparksFrom ?? part, { count });
  onFollow?.();
  await followThrough;
  settle(part);
}

async function launch(icon: Element, { after, event, onLaunch }: Feel.Launch = {}): Promise<void> {
  if (quiet(event)) {
    after?.();
    return;
  }
  const drawnBack = "translate(-3px, 3px) scale(.88)";
  await play(icon, {
    duration: DURATION.anticipate,
    easing: EASE_CSS.anticipate,
    fill: "forwards",
    frames: [{ transform: "none" }, { transform: drawnBack }],
  });
  onLaunch?.();
  await play(icon, {
    duration: DURATION.fast,
    easing: EASE_CSS.launch,
    fill: "forwards",
    frames: [
      { opacity: 1, transform: drawnBack },
      { offset: 0.6, opacity: 1, transform: "translate(24px, -24px)" },
      { opacity: 0, transform: "translate(40px, -40px)" },
    ],
  });
  settle(icon);
  if (!after) return;
  after();
  await play(icon, {
    duration: DURATION.settle,
    frames: [
      { opacity: 0, transform: "scale(.6)" },
      { opacity: 1, transform: "none" },
    ],
  });
}

async function shakeMark(mark: HTMLElement, { distance, event }: { distance?: number; event?: Event } = {}): Promise<void> {
  if (quiet(event)) return;
  await shake(mark, { distance });
}

function glide(el: Element, from: DOMRect, { event }: { event?: Event } = {}): Promise<void> {
  const to = el.getBoundingClientRect();
  if (quiet(event) || !to.width) return Promise.resolve();
  const dx = from.left - to.left;
  const sx = from.width / to.width;
  return play(el, {
    duration: DURATION.follow,
    frames: [
      { transform: `translateX(${dx}px) scaleX(${sx})`, transformOrigin: "left center" },
      {
        offset: 0.45,
        transform: `translateX(${dx * 0.4}px) scaleX(${Math.max(sx, 1) * 1.12})`,
        transformOrigin: "left center",
      },
      { transform: "none", transformOrigin: "left center" },
    ],
  });
}

function fly(from: Element, to: Element, { duration = DURATION.burst, event, onArrive }: Feel.Fly = {}): Promise<void> {
  if (quiet(event)) {
    onArrive?.();
    return Promise.resolve();
  }
  const start = from.getBoundingClientRect();
  const end = to.getBoundingClientRect();
  const a = { x: start.left + start.width / 2, y: start.top + start.height / 2 };
  const b = { x: end.left + end.width / 2, y: end.top + end.height / 2 };
  const c = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - 48 };
  const at = (u: number): { x: number; y: number } => {
    const v = 1 - u;
    return { x: v * v * a.x + 2 * v * u * c.x + u * u * b.x, y: v * v * a.y + 2 * v * u * c.y + u * u * b.y };
  };
  const easeInOut = (t: number): number => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
  const host = layer();
  const dots = Array.from({ length: ECHOES + 1 }, (_, k) => {
    const dot = document.createElement("i");
    dot.className = "feel-trail";
    dot.style.opacity = k ? String(0.55 - k * 0.11) : "1";
    host.append(dot);
    return dot;
  });
  return new Promise((resolve) => {
    let arrived = false;
    const t0 = performance.now();
    const step = (now: number): void => {
      const t = (now - t0) / duration;
      dots.forEach((dot, k) => {
        const raw = t - k * ECHO_LAG;
        const q = at(easeInOut(Math.min(1, Math.max(0, raw))));
        dot.style.transform = `translate(${q.x}px, ${q.y}px) translate(-50%, -50%) scale(${1 - k * 0.15})`;
        dot.style.visibility = raw >= 1 ? "hidden" : "visible";
      });
      if (!arrived && t >= 1) {
        arrived = true;
        onArrive?.();
      }
      if (t < 1 + ECHO_LAG * ECHOES) {
        requestAnimationFrame(step);
        return;
      }
      for (const dot of dots) dot.remove();
      resolve();
    };
    requestAnimationFrame(step);
  });
}

function enter(el: Element, kind: Feel.Overlay, { event }: { event?: Event } = {}): Promise<void> {
  const weight = WEIGHTS[kind];
  settle(el);
  if (quiet(event)) return play(el, { duration: DURATION.snappy, frames: [{ opacity: 0 }, { opacity: 1 }] });
  return play(el, {
    duration: weight.enter,
    easing: weight.ease,
    frames: [
      { opacity: weight.solid ? 1 : 0, transform: weight.from },
      { opacity: 1, transform: "none" },
    ],
  });
}

function exit(el: Element, kind: Feel.Overlay, { event }: { event?: Event } = {}): Promise<void> {
  const weight = WEIGHTS[kind];
  settle(el);
  if (quiet(event)) {
    return play(el, { duration: DURATION.fast, fill: "forwards", frames: [{ opacity: 1 }, { opacity: 0 }] });
  }
  return play(el, {
    duration: weight.enter * EXIT_RATIO,
    fill: "forwards",
    frames: [
      { opacity: 1, transform: "none" },
      { opacity: weight.solid ? 1 : 0, transform: weight.from },
    ],
  });
}

export const Feel = {
  beat,
  enter,
  exit,
  fly,
  glide,
  launch,
  pop,
  quiet,
  settle,
  shake: shakeMark,
  sparks,
  squash,
} as const;
