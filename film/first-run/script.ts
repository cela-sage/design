import type { Who } from "../cast";
import type { Sheet } from "../liquid";
import { Ease, mix, share } from "../time";

export interface Lead {
  who: Who;
  members: Who[];
  name: string;
}
export interface FirstRun {
  domains: Lead[];
  folders: string[];
  /** How the title ends, "an organization out." when unset. */
  out?: string;
  /** How fast it plays: 2 takes half as long. */
  pace?: number;
  /** Who stands on top, Chief of Staff when unset. */
  who?: Who;
}

export const BEAT = {
  type: 0.05,
  folders: 0.28,
  comma: 1.12,
  letters: 1.42,
  pull: 1.62,
  gather: 2.62,
  leap: 2.84,
  pour: 3.16,
  second: 3.3,
  life: 4.6,
  still: 4.8,
  back: 5.6,
  melt: 6.76,
  lift: 7.12,
  name: 7.6,
  full: 7.92,
  end: 8.5,
};

/** Where the organization is drawn at a moment: poured out, standing whole, then the same pour run backwards. */
export const poured = (now: number): number => {
  const back = share(now, BEAT.back, 1.8);
  return Math.min(now, mix(BEAT.still, BEAT.pour, back ** 2 * (3 - 2 * back)));
};

/** The headline and Chief of Staff rise into the screen as one, on this one move. */
export const lifted = (now: number): number => Ease.inOut(share(now, BEAT.lift, 0.85));

export const SIZE = { height: 900, width: 1440 };

export const layout = ({ height, width }: Sheet) => {
  const y = (value: number): number => (value * height) / SIZE.height;
  return {
    chief: { size: 112, y: y(148) },
    height,
    lead: { bar: y(256), size: 96, y: y(376) },
    line: { baseline: y(800), size: 132, tracking: -0.04 },
    middle: width / 2,
    pool: y(700),
    shelf: y(188),
    team: { bar: y(500), gap: 84, size: 54, y: y(572) },
    type: { baseline: y(524), size: 224, tracking: -0.045 },
    width,
  };
};
export type Layout = ReturnType<typeof layout>;
