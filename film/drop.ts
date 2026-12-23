import type { Ink } from "./liquid";
import type { Point } from "./path";

import { circle } from "./shape";
import { Ease, mix, share, spring } from "./time";

export interface DropOptions {
  at: number;
  from?: Point;
  goo: number;
  leave: "back" | "shrink";
  out?: number;
  outTime: number;
  size: number;
  time: number;
  to: Point;
}

const WELL = 0.28;
const STEP = 0.012;
const REST: Point = [0, 0];

/** A drop that wells up at `from` and flows to `to`, or swells where it is when nothing says where it comes from. */
export const drop =
  ({ at, from, goo, leave, out = Infinity, outTime, size, time, to }: DropOptions) =>
  (now: number, inks: Ink[]): void => {
    const gone = share(now, out, outTime);
    if (now <= at || gone >= 1) return;
    const spot = (moment: number): Point => {
      if (!from) return to;
      const there = Ease.inOut(share(moment, at + WELL * time, (1 - WELL) * time));
      const back = leave === "back" ? Ease.inOut(share(moment, out, outTime * (1 - WELL))) : 0;
      return [mix(from[0], to[0], there - back), mix(from[1], to[1], there - back)];
    };
    const grown = from ? Ease.inOut(share(now, at, WELL * time)) : spring(now - at, { damping: 0.55, hz: 1.4 / time });
    const left = leave === "back" && from ? share(gone, 1 - WELL, WELL) : gone;
    const [x, y] = spot(now);
    const [bx, by] = spot(now + STEP);
    const [ax, ay] = spot(now - STEP);
    const [dx, dy] = from ? [bx - ax, by - ay] : REST;
    inks.push({
      angle: Math.atan2(dy, dx),
      goo,
      shape: circle((size / 2) * grown * (1 - Ease.inOut(left))),
      stretch: 1 + Math.min(0.42, Math.hypot(dx, dy) / STEP / 2 / 2600),
      x,
      y,
    });
  };
