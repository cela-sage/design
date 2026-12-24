import type { Pull } from "../film/trace";

/** Ink's faces are drawn on a square this wide, so a drawing is too. */
export const UNITS = 32;

export interface Spot {
  size: number;
  x: number;
  y: number;
}
export interface Place {
  pull: Pull;
  scale: number;
  x: number;
  y: number;
}

export const transformOf = ({ pull: [a, b, c, d], scale, x, y }: Place): string =>
  `matrix(${[a * scale, b * scale, c * scale, d * scale, x, y].map((value) => value.toFixed(3)).join(" ")})`;

export const isSameSpot = (one: Spot, other: Spot): boolean =>
  Math.abs(one.x - other.x) < 1 && Math.abs(one.y - other.y) < 1 && Math.abs(one.size - other.size) < 1;

export const farFrom = (one: Spot, other: Spot): number => Math.hypot(one.x - other.x, one.y - other.y);
