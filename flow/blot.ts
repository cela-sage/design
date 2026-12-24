import "../utils/ink-avatar.js";

import type { InjectionKey } from "vue";

import { circle, fromPath, type Shape } from "../film/shape";
import { likenessOf, type Likeness } from "./face";
import { UNITS } from "./place";

export interface Drawing {
  cuts?: string;
  path?: string;
  pen?: number;
  turn?: number;
}

export interface Blot extends Drawing {
  at?: number;
  element: HTMLElement;
  for: number;
  from?: string;
  id: string;
  isPoured: boolean;
  leave: "back" | "shrink";
}

export interface Look {
  cuts: string;
  likeness?: Likeness;
  pen: number;
  shape: Shape;
  turn: number;
}

export interface Flow {
  add: (read: () => Blot) => () => void;
}
export const FLOW: InjectionKey<Flow> = Symbol("flow");

const MIDDLE = { cx: UNITS / 2, cy: UNITS / 2, unit: 1 };
const ROUND = circle(UNITS / 2);

export const shapeOf = (path?: string): Shape => (path ? fromPath(path, MIDDLE) : ROUND);

export const lookOf = ({ cuts = "", element, path, pen = 1, turn = 0 }: Blot): Look => {
  const avatar = element.querySelector("ink-avatar");
  const likeness = avatar ? likenessOf(avatar) : undefined;
  return { cuts, likeness, pen, shape: shapeOf(likeness?.silhouette ?? path), turn: (turn * Math.PI) / 180 };
};
