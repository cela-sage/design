import { contour } from "./contour";
import { radiiAround, radiusAt, type Shape } from "./shape";
import { clamp, mix } from "./time";
import { pullOf, trace } from "./trace";

export interface Body {
  /** Pulled long along `angle`: 1 is at rest, 1.4 is moving fast. Its area stays the same. */
  angle?: number;
  goo?: number;
  shape: Shape;
  stretch?: number;
  /** Which way the shape itself is turned, in radians. */
  turn?: number;
  x: number;
  y: number;
}
/** Runs meet end to end without the bulge two joined drops would have. */
export interface Stream {
  from: [x: number, y: number, radius: number];
  to: [x: number, y: number, radius: number];
}
export type Ink = Body | Stream;

export interface Sheet {
  height: number;
  width: number;
}

type Box = readonly [left: number, top: number, right: number, bottom: number];
interface Part {
  box: Box;
  goo: number;
  isRun: boolean;
  near: (x: number, y: number) => number;
  /** The least and the most `near` can be within `reach` of a point. */
  range: (x: number, y: number, reach: number) => [least: number, most: number];
}

interface Polar {
  away: number;
  facing: number;
}

const RUN_GOO = 14;

const bodyPart = ({ angle = 0, goo = 20, shape, stretch = 1, turn = 0, x: cx, y: cy }: Body): Part => {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const [long, wide] = [stretch, 1 / stretch];
  const tight = Math.min(long, wide);
  const far = Math.max(...shape) * Math.max(long, wide) + goo;
  const seen = (x: number, y: number): Polar => {
    const [dx, dy] = [x - cx, y - cy];
    const along = (dx * cos + dy * sin) / long;
    const across = (dy * cos - dx * sin) / wide;
    const px = along * cos - across * sin;
    const py = along * sin + across * cos;
    return { away: Math.hypot(px, py), facing: Math.atan2(py, px) - turn };
  };
  return {
    box: [cx - far, cy - far, cx + far, cy + far],
    goo,
    isRun: false,
    near: (x, y) => {
      const { away, facing } = seen(x, y);
      return (away - radiusAt(shape, facing)) * tight;
    },
    range: (x, y, reach) => {
      const { away, facing } = seen(x, y);
      const about = reach / tight;
      const [shortest, longest] = radiiAround(shape, facing, about < away ? Math.asin(about / away) : Math.PI);
      return [(away - about - longest) * tight, (away + about - shortest) * tight];
    },
  };
};

const streamPart = ({ from: [ax, ay, ar], to: [bx, by, br] }: Stream): Part => {
  const [ex, ey] = [bx - ax, by - ay];
  const length = ex * ex + ey * ey || 1;
  const far = Math.max(ar, br) + RUN_GOO;
  const steep = Math.hypot(1, (br - ar) / (Math.hypot(ex, ey) || Infinity));
  const near = (x: number, y: number): number => {
    const at = clamp(((x - ax) * ex + (y - ay) * ey) / length);
    return Math.hypot(x - ax - ex * at, y - ay - ey * at) - (ar + (br - ar) * at);
  };
  return {
    box: [Math.min(ax, bx) - far, Math.min(ay, by) - far, Math.max(ax, bx) + far, Math.max(ay, by) + far],
    goo: RUN_GOO,
    isRun: true,
    near,
    range: (x, y, reach) => [near(x, y) - reach * steep, near(x, y) + reach * steep],
  };
};

const join = (a: number, b: number, goo: number): number => {
  const meet = Math.max(goo - Math.abs(a - b), 0) / goo;
  return Math.min(a, b) - meet * meet * goo * 0.25;
};

const CELL = 4;
const BLOCK = 8;
const REACH = (CELL * BLOCK * Math.SQRT2) / 2;
const DEEP = REACH * 1.4;

/** Two drops join by the smaller goo of the two, so what is joined so far keeps the goo of whichever part of it is near. */
const depth = (parts: Part[], x: number, y: number): number => {
  let value = Infinity;
  for (const part of parts) if (part.isRun) value = Math.min(value, part.near(x, y));
  let goo = RUN_GOO;
  for (const part of parts) {
    if (part.isRun) continue;
    const near = part.near(x, y);
    const least = Math.min(goo, part.goo);
    goo = mix(goo, part.goo, clamp(0.5 + (value - near) / (2 * least)));
    value = join(value, near, least);
  }
  return value;
};

const meets = ([left, top, right, bottom]: Box, [x, y, toX, toY]: Box): boolean =>
  left < toX && x < right && top < toY && y < bottom;

const joined = (all: Part[], { height, width }: Sheet): string => {
  const [wide, tall] = [Math.ceil(width / CELL / BLOCK), Math.ceil(height / CELL / BLOCK)];
  const [columns, rows] = [wide * BLOCK, tall * BLOCK];
  const across = columns + 1;
  const field = new Float32Array(across * (rows + 1)).fill(1);
  const edges = new Set<number>();

  // Only the blocks some ink reaches are measured, which is what keeps a whole window at 60 frames a second.
  const blocks = new Map<number, Part[]>();
  const into = (value: number, most: number): number => clamp(Math.floor(value / CELL / BLOCK), 0, most - 1);
  for (const part of all) {
    const [left, top, right, bottom] = part.box;
    if (right < 0 || bottom < 0 || left > width || top > height) continue;
    for (let row = into(top, tall); row <= into(bottom, tall); row++) {
      for (let column = into(left, wide); column <= into(right, wide); column++) {
        const block = row * wide + column;
        const held = blocks.get(block);
        if (held) held.push(part);
        else blocks.set(block, [part]);
      }
    }
  }

  const fill = (block: number, valueAt: (x: number, y: number) => number): void => {
    const [startX, startY] = [(block % wide) * BLOCK, Math.floor(block / wide) * BLOCK];
    for (let row = startY; row <= startY + BLOCK; row++)
      for (let column = startX; column <= startX + BLOCK; column++)
        field[row * across + column] = valueAt(column * CELL, row * CELL);
  };
  for (const [block, parts] of blocks) {
    const [x, y] = [((block % wide) + 0.5) * BLOCK * CELL, (Math.floor(block / wide) + 0.5) * BLOCK * CELL];
    const ranges = parts.map((part) => part.range(x, y, REACH));
    if (ranges.some(([, most]) => most < -DEEP)) {
      fill(block, () => -1);
      continue;
    }
    const close = parts.filter(({ goo }, index) => (ranges[index]?.[0] ?? Infinity) < REACH / 2 + goo);
    if (!close.length) continue;
    fill(block, (px, py) => depth(close, px, py));
    edges.add(block);
  }

  const isLive = (column: number, row: number): boolean =>
    edges.has(Math.floor(row / BLOCK) * wide + Math.floor(column / BLOCK));
  return contour({ cell: CELL, columns, field, isLive, rows });
};

/** The outline of all the ink as one SVG path. What nothing can join keeps the outline it came with, which is finer than the field and costs next to nothing. */
export const outline = (inks: Ink[], sheet: Sheet): string => {
  const parts = inks.map((ink) => ("shape" in ink ? bodyPart(ink) : streamPart(ink)));
  const close: Part[] = [];
  let d = "";
  for (const [index, ink] of inks.entries()) {
    const part = parts[index];
    if (!part) continue;
    const isAlone = parts.every((other) => other === part || !meets(part.box, other.box));
    if (isAlone && "shape" in ink) d += trace(ink.shape, { pull: pullOf(ink), x: ink.x, y: ink.y });
    else close.push(part);
  }
  return close.length ? d + joined(close, sheet) : d;
};
