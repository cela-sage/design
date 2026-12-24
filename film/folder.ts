import { ICONS } from "../utils/icons";

import { fromPath, type Shape } from "./shape";
import { draw, place, show, type Placement } from "./svg";

export const folderShape = (): Shape => fromPath(ICONS.folder, { cx: 8, cy: 8, unit: 1 });

export interface Folder {
  /** 0 is an empty outline, 1 is full of ink. */
  fill: (level: number, now: number) => void;
  label: (opacity: number) => void;
  node: SVGGElement;
  put: (placement: Placement) => void;
}

const FLOOR = 4.6;
const RIM = -4.6;
const LINE_FITS = 11;
const LINE_HEIGHT = 1.6;

const linesOf = (name: string): string[] => {
  if (name.length <= LINE_FITS) return [name];
  const breaks = ["-", "_", ".", " "].map((mark) => name.lastIndexOf(mark, LINE_FITS - 1) + 1);
  const cut = Math.max(...breaks) || LINE_FITS;
  const rest = name.slice(cut);
  return [name.slice(0, cut), rest.length > LINE_FITS ? `${rest.slice(0, LINE_FITS - 1)}…` : rest];
};

const surface = (level: number, now: number): string => {
  const top = FLOOR + (RIM - FLOOR) * level;
  const swing = 0.32 * Math.sin(level * Math.PI) ** 0.5;
  let d = `M-7 7V${top}`;
  for (let x = -7; x <= 7; x += 0.5) {
    const wave = Math.sin(x * 0.9 + now * 7) + 0.5 * Math.sin(x * 1.7 - now * 5);
    d += `L${x} ${(top + swing * wave).toFixed(3)}`;
  }
  return `${d}V7Z`;
};

export const folder = (parent: Element, name: string, uid: string): Folder => {
  const node = draw(parent, "g");
  const clip = draw(node, "clipPath", { id: `${uid}-shape` });
  draw(clip, "path", { d: ICONS.folder, transform: "translate(-8 -8)" });
  const waterline = draw(node, "clipPath", { id: `${uid}-ink` });
  const wave = draw(waterline, "path");

  const shell = draw(node, "path", {
    d: ICONS.folder,
    fill: "var(--surface-raised)",
    stroke: "var(--line-strong)",
    "stroke-width": 1.25,
    transform: "translate(-8 -8)",
    "vector-effect": "non-scaling-stroke",
  });
  const word = (fill: string, inside: Element): SVGTextElement => {
    const text = draw(inside, "text", {
      fill,
      "font-family": "var(--font-mono)",
      "font-size": 1.3,
      "font-weight": 500,
    });
    const lines = linesOf(name);
    for (const [at, line] of lines.entries())
      draw(text, "tspan", { x: -4.1, y: 3.1 - (lines.length - 1 - at) * LINE_HEIGHT }).textContent = line;
    return text;
  };
  const under = word("var(--ink)", node);
  const body = draw(node, "g", { "clip-path": `url(#${uid}-shape)` });
  const ink = draw(body, "path", { fill: "var(--ink)" });
  const over = word("var(--canvas)", draw(node, "g", { "clip-path": `url(#${uid}-ink)` }));

  const fill = (level: number, now: number): void => {
    const isFull = level >= 1;
    show(shell, isFull ? 0 : 1);
    show(under, isFull ? 0 : 1);
    show(body, level > 0 ? 1 : 0);
    const d = isFull ? "M-8 -8H8V8H-8Z" : surface(level, now);
    ink.setAttribute("d", d);
    wave.setAttribute("d", d);
  };
  return {
    fill,
    label: (opacity) => {
      show(under, opacity);
      show(over, opacity);
    },
    node,
    put: (placement) => place(node, placement),
  };
};
