import type { Ink } from "./liquid";
import type { Point } from "./path";
import { circle, scaled, type Shape } from "./shape";
import { mix, ring, share, spring } from "./time";

export interface LeapOptions {
  /** How far down it is already pressed when it goes, as a share of its height. */
  crouch?: number;
  from: Point;
  /** How large the drop is on its way, by the clock. */
  radius: (now: number) => number;
  /** What it still looks like before it is a plain drop, one unit across the middle. */
  shape?: (now: number) => Shape;
  start: number;
  to: Point;
}
export interface Leap {
  at: (now: number) => Point;
  run: (now: number, inks: Ink[]) => void;
}

/** The pool jumping to where it is needed: long while it is fast, a tail behind it, a bounce where it lands. */
export const leap = ({ crouch = 0, from, radius, shape, start, to }: LeapOptions): Leap => {
  const at = (now: number): Point => {
    const flight = spring(now - start, { damping: 0.78, hz: 1.75 });
    return [mix(from[0], to[0], flight), mix(from[1], to[1], flight)];
  };
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const run = (now: number, inks: Ink[]): void => {
    const elapsed = now - start;
    const size = radius(now);
    const pressed = crouch * (1 - share(elapsed, 0, 0.12));
    const [cx, cy] = at(now);
    const [x, y] = [cx - Math.cos(angle) * size * pressed, cy - Math.sin(angle) * size * pressed];
    const [bx, by] = at(now + 0.012);
    const [ax, ay] = at(now - 0.012);
    const speed = Math.hypot(bx - ax, by - ay) / 0.024;
    const bounce = 1 + 0.16 * ring(elapsed - 0.3, { decay: 7, hz: 2.6 });
    inks.push({
      angle,
      goo: 64,
      shape: shape ? scaled(shape(now), size) : circle(size),
      stretch: (1 + Math.min(0.42, speed / 5200)) * bounce * (1 - pressed),
      x,
      y,
    });
    const thin = 1 - share(elapsed, 0.18, 0.3);
    if (thin <= 0 || far < size * 2) return;
    const [tx, ty] = at(now - 0.1);
    const lag = size * 0.4;
    inks.push({
      from: [tx - Math.cos(angle) * lag, ty - Math.sin(angle) * lag, size * 0.34 * thin],
      to: [x, y, size * 0.7],
    });
  };
  return { at, run };
};
