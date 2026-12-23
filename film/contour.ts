export interface Grid {
  cell: number;
  columns: number;
  /** One value per crossing, row by row, below zero where there is ink. */
  field: Float32Array;
  isLive: (column: number, row: number) => boolean;
  rows: number;
}
type Spot = readonly [x: number, y: number];

const [T, R, B, L] = [0, 1, 2, 3];
// Keyed by which corners hold ink, clockwise from the top left as bits 1, 2, 4 and 8; each two entries are a run from one side to another.
const RUNS: Record<number, readonly number[]> = {
  1: [L, T],
  2: [T, R],
  3: [L, R],
  4: [R, B],
  5: [L, T, R, B],
  6: [T, B],
  7: [L, B],
  8: [B, L],
  9: [B, T],
  10: [T, R, B, L],
  11: [B, R],
  12: [R, L],
  13: [R, T],
  14: [T, L],
};
const JOINED: Record<number, readonly number[]> = { 5: [R, T, L, B], 10: [T, L, B, R] };

const round = (value: number): number => Math.round(value * 100) / 100;

const smooth = (loop: Spot[]): string => {
  const middle = ([ax, ay]: Spot, [bx, by]: Spot): string => `${round((ax + bx) / 2)} ${round((ay + by) / 2)}`;
  const [first] = loop;
  const last = loop.at(-1);
  if (!first || !last || loop.length < 3) return "";
  const curves = loop.map((spot, index) => {
    const next = loop[index + 1] ?? first;
    return `Q${round(spot[0])} ${round(spot[1])} ${middle(spot, next)}`;
  });
  return `M${middle(last, first)}${curves.join("")}Z`;
};

/** Marching squares: every loop the field's zero line makes, as one SVG path. */
export const contour = ({ cell, columns, field, isLive, rows }: Grid): string => {
  const across = columns + 1;
  const at = (node: number): number => field[node] ?? 1;
  // An edge is numbered by the crossing it starts from: 2n runs across, 2n + 1 runs down.
  const next = new Map<number, number>();
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      if (!isLive(column, row)) continue;
      const node = row * across + column;
      const corners = [at(node), at(node + 1), at(node + across + 1), at(node + across)];
      const kind = corners.reduce((bits, value, index) => (value < 0 ? bits | (1 << index) : bits), 0);
      if (!kind || kind === 15) continue;
      const isJoined = corners.reduce((sum, value) => sum + value, 0) < 0;
      const runs = (isJoined && JOINED[kind]) || RUNS[kind] || [];
      const sides = [2 * node, 2 * (node + 1) + 1, 2 * (node + across), 2 * node + 1];
      for (let index = 0; index < runs.length; index += 2)
        next.set(sides[runs[index] ?? 0] ?? 0, sides[runs[index + 1] ?? 0] ?? 0);
    }
  }

  const spot = (edge: number): Spot => {
    const node = edge >> 1;
    const isDown = edge % 2 === 1;
    const [a, b] = [at(node), at(node + (isDown ? across : 1))];
    const cut = a / (a - b);
    const [column, row] = [node % across, Math.floor(node / across)];
    return [(column + (isDown ? 0 : cut)) * cell, (row + (isDown ? cut : 0)) * cell];
  };

  let d = "";
  for (const [start] of next) {
    const loop: Spot[] = [];
    for (let edge: number | undefined = start; typeof edge === "number" && next.has(edge);) {
      loop.push(spot(edge));
      const to: number | undefined = next.get(edge);
      next.delete(edge);
      edge = to;
    }
    d += smooth(loop);
  }
  return d;
};
