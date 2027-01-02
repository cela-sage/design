import type { Agent } from "./agent";
import { isSame } from "./history";

export interface RuleLine {
  id?: string;
  note?: string;
  taker?: string;
  text: string;
}

export interface RulePart {
  add?: string | false;
  hasTaker?: boolean;
  id: string;
  label: string;
}

export interface RuleProposal extends RuleLine {
  part: string;
}

export interface RuleTaker {
  agent: Agent;
  detail?: string;
  id: string;
}

export interface RuleSpot {
  part: string;
  row: number;
}

export type Rules = Record<string, RuleLine[]>;

const BULLET = /^\s*[-*•]\s+/;

const mapLines = (rules: Rules, change: (lines: RuleLine[], part: string) => RuleLine[]): Rules =>
  Object.fromEntries(Object.entries(rules).map(([part, lines]) => [part, change(lines, part)]));

const isBlank = ({ text }: RuleLine): boolean => !text.trim();

const bare = (line?: RuleLine): RuleLine | undefined => line && { taker: line.taker, text: line.text.trim() };

const isSameLine = (one?: RuleLine, other?: RuleLine): boolean => isSame(bare(one), bare(other));

const tidy = (rules: Rules): Rules =>
  mapLines(rules, (lines) =>
    lines.filter((line) => !isBlank(line)).map(({ id, note, taker, text }) => ({ id, note, taker, text: text.trim() })),
  );

const isReworded = (before: Rules, after: Rules): boolean => {
  const [one, other] = [tidy(before), tidy(after)];
  return Object.keys({ ...one, ...other }).some((part) => {
    const [was = [], now = []] = [one[part], other[part]];
    return was.length !== now.length || was.some((line, at) => !isSameLine(line, now[at]));
  });
};

export const Rules = {
  isBlank,
  isReworded,
  tidy,
  /** The ids and notes of the app's lines on the lines as they are typed, where both say the same. */
  annotated: (rules: Rules, from: Rules): Rules =>
    mapLines(rules, (lines, part) => {
      const known = (from[part] ?? []).values();
      return lines.map((line) => {
        if (isBlank(line)) return line;
        const { id, note } = known.next().value ?? {};
        return { ...line, id, note };
      });
    }),
  changed: (before: Rules, after: Rules): RuleSpot | undefined => {
    for (const [part, lines] of Object.entries(after)) {
      const was = before[part] ?? [];
      const row = [...lines, undefined].findIndex((line, at) => !isSameLine(line, was[at]));
      if (row >= 0) return { part, row };
    }
    return undefined;
  },
  parse: (text: string): string[] =>
    text
      .split("\n")
      .map((line) => line.replace(BULLET, "").trim())
      .filter(Boolean),
  replace: (rules: Rules, { count = 1, part, row }: RuleSpot & { count?: number }, ...lines: RuleLine[]): Rules => ({
    ...rules,
    [part]: (rules[part] ?? []).toSpliced(row, count, ...lines),
  }),
  withoutBlanks: (rules: Rules, held?: RuleSpot): Rules =>
    mapLines(rules, (lines, part) =>
      lines.filter((line, row) => !isBlank(line) || (held?.part === part && held.row === row)),
    ),
};
