/** The numbers and classes of a cue: one move on a motion scene's clock. */
export namespace Cues {
  /** When a cue moves. All times are seconds on the scene's clock. */
  export interface Timing {
    /** When it comes in. */
    at?: number;
    /** How long coming in takes. */
    for?: number;
    /** When it leaves. Never, when unset. */
    out?: number;
    /** How long leaving takes. */
    outFor?: number;
  }

  /** A way in: fade and rise, settle from large, draw a line, or none, for a thing that is there from the start. */
  export type Enter = "draw" | "in" | "none" | "settle";
  /** A way out: fade where it stands, melt to liquid, or shrink to nothing. */
  export type Leave = "fade" | "melt" | "shrink";

  const ENTER: Record<Enter, string> = { draw: "ink-draw", in: "ink-in", none: "", settle: "ink-settle" };

  /** The classes of a cue with this way in and this way out. */
  export const classes = (enter: Enter = "in", leave: Leave = "fade"): string[] =>
    ["ink-cue", ENTER[enter], `ink-leave-${leave}`].filter(Boolean);

  /** A cue's times as the custom properties its classes read: `:style="Cues.style({ at: 1.2, out: 4 })"`. */
  export const style = (timing: Timing): Record<string, number> => {
    const style: Record<string, number> = {};
    if (timing.at !== undefined) style["--at"] = timing.at;
    if (timing.for !== undefined) style["--for"] = timing.for;
    if (timing.out !== undefined) style["--out"] = timing.out;
    if (timing.outFor !== undefined) style["--out-for"] = timing.outFor;
    return style;
  };

  /** The same timing once for each of `count` things, each `gap` seconds after the one before. */
  export const stagger = (timing: Timing, count: number, gap = 0.08, outGap = gap / 2): Timing[] =>
    Array.from({ length: count }, (_, index) => ({
      ...timing,
      at: (timing.at ?? 0) + index * gap,
      out: timing.out === undefined ? undefined : timing.out + index * outGap,
    }));
}
