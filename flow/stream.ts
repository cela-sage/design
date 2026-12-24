import type { Ink } from "../film/liquid";
import type { Point } from "../film/path";
import type { Stage } from "../film/stage";
import type { Spot } from "./place";

import { route } from "../film/path";
import { pour } from "../film/pour";
import { draw, show } from "../film/svg";
import { mix, share } from "../film/time";

export interface Stream {
  cut: (now: number) => void;
  draw: (now: number, inks: Ink[]) => void;
  isCut: boolean;
  isOver: (now: number) => boolean;
  land: number;
  remove: () => void;
  runsIn: number;
  start: number;
  to: Spot;
}
export interface StreamOptions {
  from: Spot;
  start: number;
  time: number;
  tip: number;
  to: Spot;
}

const DRY = 0.6;
const CUT = 0.2;
const POINTS = 32;

const branch = (from: Spot, to: Spot): Point[] => {
  const isUpright = Math.abs(to.y - from.y) * 4 > Math.abs(to.x - from.x);
  return Array.from({ length: POINTS + 1 }, (_, index) => {
    const way = index / POINTS;
    const left = 1 - way;
    const along = 3 * way * left * (0.66 * left + 0.4 * way) + way ** 3;
    const across = way ** 2 * (3 - 2 * way);
    return [mix(from.x, to.x, isUpright ? across : along), mix(from.y, to.y, isUpright ? along : across)];
  });
};

export const streamOf = (stage: Stage, { from, start, time, tip, to }: StreamOptions): Stream => {
  const thread = draw(stage.back, "g");
  const points = branch(from, to);
  const [before, end] = [points.at(-2) ?? [from.x, from.y], points.at(-1) ?? [to.x, to.y]];
  const { land, run } = pour(thread, { radius: tip * 0.42, route: route(points), start, time, tip });
  let cutAt = Infinity;
  const self: Stream = {
    cut: (now) => {
      cutAt = Math.min(cutAt, now);
      self.isCut = true;
    },
    draw: (now, inks) => {
      const left = 1 - share(now, cutAt, CUT);
      const own: Ink[] = [];
      run(now, own);
      if (left === 1) {
        inks.push(...own);
        return;
      }
      show(thread, left);
      for (const ink of own) {
        if ("shape" in ink) inks.push({ ...ink, shape: ink.shape.map((radius) => radius * left) });
        else
          inks.push({
            from: [ink.from[0], ink.from[1], ink.from[2] * left],
            to: [ink.to[0], ink.to[1], ink.to[2] * left],
          });
      }
    },
    isCut: false,
    isOver: (now) => now > Math.min(land + DRY, cutAt + CUT),
    land,
    remove: () => thread.remove(),
    runsIn: Math.atan2(end[1] - before[1], end[0] - before[0]),
    start,
    to,
  };
  return self;
};
