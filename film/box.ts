import type { Stage } from "./stage";

/** Where something on the page stands on the sheet: its size, and its middle. */
export interface Box {
  height: number;
  width: number;
  x: number;
  y: number;
}

export const boxOf = (node: Element | undefined, { svg, width }: Stage): Box => {
  const frame = svg.getBoundingClientRect();
  const scale = frame.width / width || 1;
  const rect = node?.getBoundingClientRect() ?? new DOMRect(frame.x, frame.y, 0, 0);
  return {
    height: rect.height / scale,
    width: rect.width / scale,
    x: (rect.left - frame.left + rect.width / 2) / scale,
    y: (rect.top - frame.top + rect.height / 2) / scale,
  };
};
