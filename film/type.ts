import type { Stage } from "./stage";

import { draw } from "./svg";

export interface Letter {
  /** The middle of the glyph's own width, on its baseline. Glyphs turn and scale about this point. */
  cx: number;
  glyph: string;
  node: SVGTextElement;
  width: number;
  x: number;
}
export interface Face {
  size: number;
  tracking?: number;
  weight?: number;
}
export interface Glyph {
  cx: number;
  glyph: string;
  size: number;
  y: number;
}

const FAMILY = "var(--font-sans)";
const [ASCENT, DESCENT] = [0.92, 0.22];

const measure = (text: string, { size, tracking = 0, weight = 500 }: Face): Omit<Letter, "cx" | "node">[] => {
  const pen = document.createElement("canvas").getContext("2d");
  if (!pen) return [];
  pen.font = `${weight} ${size}px ${getComputedStyle(document.documentElement).getPropertyValue("--font-sans")}`;
  // Measured from the start of the line each time, since kerning makes a glyph's place depend on what stands before it.
  const span = (count: number): number => pen.measureText(text.slice(0, count)).width + count * tracking * size;
  return Array.from(text, (glyph, index) => ({ glyph, width: pen.measureText(glyph).width, x: span(index) }));
};

export const setGlyph = (parent: Element, glyph: string, { size, weight = 500 }: Face): SVGTextElement => {
  const node = draw(parent, "text", {
    fill: "var(--ink)",
    "font-family": FAMILY,
    "font-size": size,
    "font-weight": weight,
    "text-anchor": "middle",
  });
  node.textContent = glyph;
  return node;
};

/** A line of type set around `cx`, each glyph its own node so it can move alone. */
export const setLine = (parent: Element, text: string, { cx, ...face }: Face & { cx: number }): Letter[] => {
  const glyphs = measure(text, face);
  const last = glyphs.at(-1);
  const start = cx - ((last?.x ?? 0) + (last?.width ?? 0)) / 2;
  return glyphs
    .filter(({ glyph }) => glyph.trim())
    .map(({ glyph, width, x }) => {
      const left = start + x;
      return { cx: left + width / 2, glyph, node: setGlyph(parent, glyph, face), width, x: left };
    });
};

/** Where the page itself set each glyph inside `node`, so a drawn line can land on it. */
export const readLine = (node: Element, { svg, unit, width }: Stage): Glyph[] => {
  const frame = svg.getBoundingClientRect();
  const scale = width / frame.width || 1;
  const { fontSize, letterSpacing } = getComputedStyle(node);
  const [size, tracking] = [Number.parseFloat(fontSize) / unit, (Number.parseFloat(letterSpacing) || 0) / unit];
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const glyphs: Glyph[] = [];
  for (let text = walker.nextNode(); text; text = walker.nextNode()) {
    for (const [index, glyph] of [...(text.textContent ?? "")].entries()) {
      if (!glyph.trim()) continue;
      range.setStart(text, index);
      range.setEnd(text, index + 1);
      const box = range.getBoundingClientRect();
      glyphs.push({
        cx: (box.left - frame.left + box.width / 2) * scale - tracking / 2,
        glyph,
        size,
        y: (box.top - frame.top + box.height / 2) * scale + (size * (ASCENT - DESCENT)) / 2,
      });
    }
  }
  return glyphs;
};
