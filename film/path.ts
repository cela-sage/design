import { clamp, mix } from "./time";

export type Point = readonly [x: number, y: number];

export interface Route {
  at: (distance: number) => Point;
  d: string;
  length: number;
}

const STEPS = 6;

const gap = ([ax, ay]: Point, [bx, by]: Point): number => Math.hypot(bx - ax, by - ay);

const toward = (from: Point, to: Point, distance: number): Point => {
  const share = distance / (gap(from, to) || 1);
  return [mix(from[0], to[0], share), mix(from[1], to[1], share)];
};

const curve = (start: Point, corner: Point, end: Point): Point[] =>
  Array.from({ length: STEPS + 1 }, (_, step) => {
    const t = step / STEPS;
    const along = (axis: 0 | 1): number =>
      (1 - t) ** 2 * start[axis] + 2 * t * (1 - t) * corner[axis] + t ** 2 * end[axis];
    return [along(0), along(1)];
  });

/** A route along straight runs, its corners eased by `bend` for whatever travels it. */
export const route = (points: Point[], bend = 0): Route => {
  const eased = points.flatMap((point, index) => {
    const [before, after] = [points[index - 1], points[index + 1]];
    if (!before || !after || !bend) return [point];
    const start = toward(point, before, Math.min(bend, gap(before, point) / 2));
    const end = toward(point, after, Math.min(bend, gap(point, after) / 2));
    return curve(start, point, end);
  });
  const marks: number[] = [];
  for (const [index, point] of eased.entries())
    marks.push((marks[index - 1] ?? 0) + gap(eased[index - 1] ?? point, point));
  const length = marks.at(-1) ?? 0;

  const at = (distance: number): Point => {
    const spot = clamp(distance, 0, length);
    const index = Math.max(
      1,
      marks.findIndex((mark) => mark >= spot),
    );
    const [from, to] = [eased[index - 1], eased[index]];
    if (!from || !to) return points[0] ?? [0, 0];
    return toward(from, to, spot - (marks[index - 1] ?? 0));
  };
  return { at, d: `M${eased.map(([x, y]) => `${x} ${y}`).join("L")}`, length };
};
