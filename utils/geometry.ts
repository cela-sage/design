export const ZOOM_STEP = 1.5;

export interface MeasurableBox {
  offsetLeft: number;
  offsetTop: number;
  offsetWidth: number;
  offsetHeight: number;
}

export type ClampAxisOptions = {
  pan: number;
  size: number;
  min: number;
  max: number;
  zoom: number;
};

export function boxOf(
  entries: MeasurableBox[],
): { maxX: number; maxY: number; minX: number; minY: number } | undefined {
  if (!entries.length) return;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const el of entries) {
    minX = Math.min(minX, el.offsetLeft);
    minY = Math.min(minY, el.offsetTop);
    maxX = Math.max(maxX, el.offsetLeft + el.offsetWidth);
    maxY = Math.max(maxY, el.offsetTop + el.offsetHeight);
  }
  return { maxX, maxY, minX, minY };
}

export function clampAxis({
  pan,
  size,
  min,
  max,
  zoom,
}: ClampAxisOptions): number {
  const lo = size - max * zoom;
  const hi = -min * zoom;
  return lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, pan));
}

export function measurableChildren(children: Iterable<Element>): HTMLElement[] {
  return [...children].filter(
    (el): el is HTMLElement => el instanceof HTMLElement,
  );
}
