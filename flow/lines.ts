import type { Look } from "./blot";

import { draw, show } from "../film/svg";
import { Ease, share } from "../film/time";
import { transformOf, UNITS, type Place } from "./place";

export interface Lines {
  draw: (now: number, place: Place) => void;
  heal: (at: number) => void;
  isBusy: (now: number) => boolean;
  isOver: (now: number) => boolean;
  remove: () => void;
}

const DRAWN = 0.5;
const HEALED = 0.12;

/** One path a stroke, because a dash starts over at every part of a path and the short ones would finish first. */
export const linesOf = (parent: Element, { cuts, pen }: Pick<Look, "cuts" | "pen">, starts = -Infinity): Lines => {
  let healed = Infinity;
  const node = draw(parent, "g", {
    fill: "none",
    stroke: "var(--canvas)",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  });
  const middle = draw(node, "g", { transform: `translate(${-UNITS / 2} ${-UNITS / 2})` });
  const strokes = cuts
    .split(/(?=M)/)
    .filter(Boolean)
    .map((d) => draw(middle, "path", { d, pathLength: 1, "stroke-dasharray": "1 1" }));

  return {
    draw: (now, place) => {
      const [drawn, thick] = [share(now, starts, DRAWN), 1 - share(now, healed, HEALED)];
      show(node, drawn > 0 && thick > 0 ? 1 : 0);
      node.setAttribute("transform", transformOf(place));
      for (const [index, stroke] of strokes.entries()) {
        const line = Ease.inOut(share(drawn, (0.45 * index) / strokes.length, 0.55));
        stroke.style.display = line > 0 ? "" : "none";
        stroke.setAttribute("stroke-dashoffset", String(1 - line));
        stroke.setAttribute("stroke-width", String(pen * thick));
      }
    },
    heal: (at) => {
      healed = Math.min(healed, at);
    },
    isBusy: (now) => now < starts + DRAWN || healed < Infinity,
    isOver: (now) => now > healed + HEALED,
    remove: () => node.remove(),
  };
};
