import type { Body } from "./liquid";
import type { Shape } from "./shape";

export type Pull = readonly [a: number, b: number, c: number, d: number];

const round = (value: number): number => Math.round(value * 100) / 100;

export const pullOf = ({ angle = 0, stretch = 1, turn = 0 }: Pick<Body, "angle" | "stretch" | "turn">): Pull => {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const [backCos, backSin] = [Math.cos(turn - angle), Math.sin(turn - angle)];
  const [long, wide] = [stretch, 1 / stretch];
  return [
    cos * long * backCos - sin * wide * backSin,
    sin * long * backCos + cos * wide * backSin,
    -cos * long * backSin - sin * wide * backCos,
    cos * wide * backCos - sin * long * backSin,
  ];
};

export const trace = (shape: Shape, { pull = [1, 0, 0, 1], x = 0, y = 0 }: Trace = {}): string => {
  const [a, b, c, d] = pull;
  const points = Array.from(shape, (radius, index) => {
    const angle = (index / shape.length) * Math.PI * 2;
    const [px, py] = [radius * Math.cos(angle), radius * Math.sin(angle)];
    return `${round(x + a * px + c * py)} ${round(y + b * px + d * py)}`;
  });
  return `M${points.join("L")}Z`;
};
export interface Trace {
  pull?: Pull;
  x?: number;
  y?: number;
}
