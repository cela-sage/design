import { mix } from "./time";

/** A silhouette as its radius at each of `TURNS` angles, so any two can blend and a drop can become anything. */
export type Shape = Float32Array;

export const TURNS = 144;
const FULL = Math.PI * 2;

export const circle = (radius = 1): Shape => new Float32Array(TURNS).fill(radius);

export const blend = (from: Shape, to: Shape, share: number): Shape =>
  from.map((radius, index) => mix(radius, to[index] ?? radius, share));

export const scaled = (shape: Shape, by: number): Shape => shape.map((radius) => radius * by);

export const radiusAt = (shape: Shape, angle: number): number => {
  const turn = (((angle / FULL) % 1) + 1) * TURNS;
  const whole = Math.floor(turn);
  return mix(shape[whole % TURNS] ?? 0, shape[(whole + 1) % TURNS] ?? 0, turn - whole);
};

/** The shortest and the longest radius between `angle - spread` and `angle + spread`. */
export const radiiAround = (shape: Shape, angle: number, spread: number): [shortest: number, longest: number] => {
  const middle = (angle / FULL) * TURNS;
  const wide = Math.min(TURNS / 2, (spread / FULL) * TURNS);
  let [shortest, longest] = [Infinity, 0];
  for (let turn = Math.floor(middle - wide); turn <= Math.ceil(middle + wide); turn++) {
    const radius = shape[((turn % TURNS) + TURNS) % TURNS] ?? 0;
    shortest = Math.min(shortest, radius);
    longest = Math.max(longest, radius);
  }
  return [shortest, longest];
};

const known = new Map<string, Shape>();
const STEPS = 16;

/** Asks a canvas, since an SVG element lays the whole page out for every point. */
export const fromPath = (d: string, { cx, cy, unit }: { cx: number; cy: number; unit: number }): Shape => {
  const key = [d, cx, cy, unit].join("|");
  const seen = known.get(key);
  if (seen) return seen;
  const path = new Path2D(d);
  const pen = document.createElement("canvas").getContext("2d");
  const shape = circle(0).map((_, index) => {
    const angle = (index / TURNS) * FULL;
    let [inside, outside] = [0, 4 * Math.max(cx, cy)];
    for (let step = 0; step < STEPS; step++) {
      const reach = (inside + outside) / 2;
      if (pen?.isPointInPath(path, cx + reach * Math.cos(angle), cy + reach * Math.sin(angle))) inside = reach;
      else outside = reach;
    }
    return inside / unit;
  });
  known.set(key, shape);
  return shape;
};

/** A drop hit from `angle` rings like a real one: its modes sound at the frequencies Rayleigh found for a free drop. */
export interface Knock {
  angle: number;
  at: number;
  force: number;
}
const MODES = [2, 3, 4].map((mode) => ({ mode, pitch: Math.sqrt(mode * (mode - 1) * (mode + 2)) / Math.sqrt(8) }));

export const rippled = (shape: Shape, knocks: Knock[], now: number, hz = 2.6): Shape => {
  const swings = MODES.map(({ mode, pitch }) => {
    let [along, across] = [0, 0];
    for (const knock of knocks) {
      const elapsed = now - knock.at;
      if (elapsed <= 0 || elapsed > 2.4) continue;
      const swing =
        (knock.force / mode ** 1.4) *
        1.6 *
        Math.exp(-(1.6 + mode * 1.7) * elapsed) *
        -Math.sin(2 * Math.PI * hz * pitch * elapsed);
      along += swing * Math.cos(mode * knock.angle);
      across += swing * Math.sin(mode * knock.angle);
    }
    return { across, along, mode };
  });
  return shape.map((radius, index) => {
    const angle = (index / TURNS) * FULL;
    let grown = 1;
    for (const { across, along, mode } of swings)
      grown += along * Math.cos(mode * angle) + across * Math.sin(mode * angle);
    return radius * Math.max(0.3, grown);
  });
};
