import { outline, type Ink, type Sheet } from "./liquid";
import { draw } from "./svg";

/** The sheet a film is drawn on, over the screen it ends as. */
export interface Stage extends Sheet {
  back: SVGGElement;
  cast: SVGGElement;
  defs: SVGDefsElement;
  front: SVGGElement;
  /** Joins everything given into one outline, so call it once a frame. */
  pool: (inks: Ink[]) => void;
  svg: SVGSVGElement;
  uid: string;
  /** How many of the screen's pixels one unit of the sheet covers. */
  unit: number;
}

let count = 0;

export const openStage = (root: HTMLElement, unit = 1): Stage => {
  const [height, width] = [root.offsetHeight / unit, root.offsetWidth / unit];
  root.querySelector(":scope > svg.ink-film")?.remove();
  const svg = draw(root, "svg", { "aria-hidden": "true", class: "ink-film", viewBox: `0 0 ${width} ${height}` });
  const defs = draw(svg, "defs");
  const back = draw(svg, "g");
  const ink = draw(svg, "path", { fill: "var(--ink)" });
  const cast = draw(svg, "g");
  const front = draw(svg, "g");
  const pool = (inks: Ink[]): void => ink.setAttribute("d", outline(inks, { height, width }));
  count += 1;
  return { back, cast, defs, front, height, pool, svg, uid: `ink-film-${count}`, unit, width };
};
