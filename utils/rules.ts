import type { Agent } from "./agent";
import { isSame } from "./history";

export interface RuleLine {
  taker?: string;
  text: string;
}

export interface RulePart {
  add?: string;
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

export const Rules = {
  isBlank,
  changed: (before: Rules, after: Rules): RuleSpot | undefined => {
    for (const [part, lines] of Object.entries(after)) {
      const was = before[part] ?? [];
      const row = [...lines, undefined].findIndex((line, at) => !isSame(line, was[at]));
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
  tidy: (rules: Rules): Rules =>
    mapLines(rules, (lines) =>
      lines.filter((line) => !isBlank(line)).map(({ taker, text }) => ({ taker, text: text.trim() })),
    ),
  withoutBlanks: (rules: Rules, held?: RuleSpot): Rules =>
    mapLines(rules, (lines, part) =>
      lines.filter((line, row) => !isBlank(line) || (held?.part === part && held.row === row)),
    ),
};
