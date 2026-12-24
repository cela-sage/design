import type { Stage } from "../film/stage";
import type { Blot, Look } from "./blot";
import type { Spot } from "./place";

import { boxOf } from "../film/box";

export interface Mark {
  blot: Blot;
  isThere: boolean;
  look?: Look;
  spot: Spot;
}
export type Marks = Map<string, Mark>;

export const spotOf = ({ element }: Blot, stage: Stage): Spot => {
  const { width: size, x, y } = boxOf(element, stage);
  return { size, x, y };
};

export const isWet = ({ element }: Blot): boolean => element.dataset.wet === "true";
export const setWet = ({ element }: Blot, isInk: boolean): void => {
  if (isInk) element.dataset.wet = "true";
  else delete element.dataset.wet;
};

export const readMarks = (blots: Iterable<() => Blot>, stage: Stage): Marks => {
  const marks: Marks = new Map();
  for (const read of blots) {
    const blot = read();
    const spot = spotOf(blot, stage);
    if (spot.size && !marks.has(blot.id)) marks.set(blot.id, { blot, isThere: !isWet(blot), spot });
  }
  return marks;
};
