const classes = (enter: Cues.Enter = "in", leave: Cues.Leave = "fade"): string[] => {
  const enters: Record<Cues.Enter, string> = {
    draw: "ink-draw",
    in: "ink-in",
    none: "",
    open: "ink-open",
    settle: "ink-settle",
    swell: "ink-swell",
  };
  return ["ink-cue", enters[enter], `ink-leave-${leave}`].filter(Boolean);
};

const style = ({ at, for: takes, out, outFor }: Cues.Timing): Record<string, number> => {
  const vars = { "--at": at, "--for": takes, "--out": out, "--out-for": outFor };
  return Object.fromEntries(
    Object.entries(vars).filter((entry): entry is [string, number] => typeof entry[1] === "number"),
  );
};

const stagger = ({ count, gap = 0.08, outGap = gap / 2, timing }: Cues.Stagger): Cues.Timing[] =>
  Array.from({ length: count }, (_, index) => ({
    ...timing,
    at: (timing.at ?? 0) + index * gap,
    out: typeof timing.out === "number" ? timing.out + index * outGap : undefined,
  }));

export const Cues = { classes, stagger, style };

export namespace Cues {
  export interface Timing {
    at?: number;
    for?: number;
    out?: number;
    outFor?: number;
  }

  export interface Stagger {
    count: number;
    gap?: number;
    outGap?: number;
    timing: Timing;
  }

  export type Enter = "draw" | "in" | "none" | "open" | "settle" | "swell";
  export type Leave = "fade" | "melt" | "shrink";
}
