export type Side = "bottom" | "left" | "right" | "top";
export type Align = "center" | "end" | "start";

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Placing {
  anchor: Box;
  panel: { width: number; height: number };
  side: Side;
  align: Align;
  gap: number;
  /** How close it may come to the window's edge. */
  margin?: number;
}

export interface Placed {
  left: number;
  top: number;
  side: Side;
}

const MARGIN = 8;

const OPPOSITE: Record<Side, Side> = { bottom: "top", left: "right", right: "left", top: "bottom" };

const roomOf = ({ anchor, gap, margin = MARGIN }: Placing, side: Side): number => {
  const ROOM: Record<Side, number> = {
    bottom: window.innerHeight - (anchor.top + anchor.height) - gap - margin,
    left: anchor.left - gap - margin,
    right: window.innerWidth - (anchor.left + anchor.width) - gap - margin,
    top: anchor.top - gap - margin,
  };
  return ROOM[side];
};

const needOf = ({ panel }: Placing, side: Side): number =>
  side === "top" || side === "bottom" ? panel.height : panel.width;

const clamp = (value: number, size: number, limit: number, margin: number): number =>
  Math.min(Math.max(value, margin), Math.max(margin, limit - size - margin));

const alongOf = (start: number, length: number, size: number, align: Align): number => {
  const ALONG: Record<Align, number> = {
    center: start + length / 2 - size / 2,
    end: start + length - size,
    start,
  };
  return ALONG[align];
};

export const place = (placing: Placing): Placed => {
  const { anchor, panel, align, gap, margin = MARGIN } = placing;
  const wanted = placing.side;
  const flipped = OPPOSITE[wanted];
  const fits = roomOf(placing, wanted) >= needOf(placing, wanted);
  const side = fits || roomOf(placing, flipped) <= roomOf(placing, wanted) ? wanted : flipped;
  const isAcross = side === "top" || side === "bottom";
  const SPOT: Record<Side, { left: number; top: number }> = {
    bottom: { left: 0, top: anchor.top + anchor.height + gap },
    left: { left: anchor.left - gap - panel.width, top: 0 },
    right: { left: anchor.left + anchor.width + gap, top: 0 },
    top: { left: 0, top: anchor.top - gap - panel.height },
  };
  const spot = SPOT[side];
  const left = isAcross ? alongOf(anchor.left, anchor.width, panel.width, align) : spot.left;
  const top = isAcross ? spot.top : alongOf(anchor.top, anchor.height, panel.height, align);
  return {
    left: clamp(left, panel.width, window.innerWidth, margin),
    top: clamp(top, panel.height, window.innerHeight, margin),
    side,
  };
};
