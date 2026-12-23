import type { Ink } from "./liquid";
import type { Route } from "./path";

import { circle } from "./shape";
import { draw, show } from "./svg";
import { clamp, Ease, mix, share } from "./time";

export interface PourOptions {
  radius: number;
  route: Route;
  start: number;
  time: number;
  /** How large the drop at the front is when it lands. */
  tip: number;
}
export interface Pour {
  land: number;
  run: (now: number, inks: Ink[]) => void;
}

const THREAD = 1.3;
const THIN = 2.4;

/** Ink let go at one end of a route: a drop runs ahead, and what follows thins into the line it leaves. */
export const pour = (parent: Element, { radius, route, start, time, tip }: PourOptions): Pour => {
  const { at, d, length } = route;
  const thread = draw(parent, "path", {
    d,
    fill: "none",
    stroke: "var(--ink)",
    "stroke-dasharray": `${length} ${length}`,
  });
  show(thread, 0);

  const run = (now: number, inks: Ink[]): void => {
    const elapsed = now - start;
    const drain = 1 - Ease.inOut(share(elapsed, time * 0.72, 0.4));
    show(thread, elapsed > 0 && drain > 0 ? 1 : 0);
    if (elapsed <= 0 || drain <= 0) return;

    const front = Ease.inOut(share(elapsed, 0, time)) * length;
    thread.setAttribute("stroke-dashoffset", String(length - front));
    thread.setAttribute("stroke-width", String(THREAD * 2 * drain));

    const tail = 150 + front * 0.35;
    const source = radius * 1.5 * (1 - share(elapsed, time * 0.25, time * 0.8));
    const width = (spot: number): number => {
      const behind = clamp(1 - (front - spot) / tail) ** 1.7 * radius;
      const rooted = clamp(1 - spot / Math.min(130, length)) ** 1.5 * source;
      return Math.max(behind, rooted) * drain;
    };
    const step = Math.max(12, front / 24);
    for (let spot = 0; spot < front; spot += step) {
      const next = Math.min(front, spot + step);
      const [a, b] = [width(spot), width(next)];
      if (Math.max(a, b) < THIN) continue;
      inks.push({ from: [...at(spot), Math.max(THREAD, a)], to: [...at(next), Math.max(THREAD, b)] });
    }
    if (elapsed > time + 0.12) return;
    const [x, y] = at(front);
    inks.push({ goo: 22, shape: circle(mix(radius * 1.15, tip, Ease.inOut(share(elapsed, 0, time)))), x, y });
  };
  return { land: start + time, run };
};
