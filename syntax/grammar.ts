import { createHighlighterCore, type LanguageInput } from "shiki/core";
import { createOnigurumaEngine } from "shiki/engine/oniguruma";
import { EncodedTokenMetadata, INITIAL, type StateStack } from "shiki/textmate";

import { SyntaxLanguages } from "./languages";
import { SyntaxRoles, type SyntaxRole } from "./roles";
import { TAILWIND } from "./tailwind";

export interface SyntaxToken {
  at: number;
  isBold: boolean;
  isItalic: boolean;
  role: SyntaxRole;
}

export interface SyntaxLine {
  state: StateStack;
  tokens: SyntaxToken[];
}

export interface SyntaxGrammar {
  read: (line: string, state?: StateStack) => SyntaxLine;
}

// The bits of TextMate's FontStyle, a const enum that an app with isolated modules can't read.
const ITALIC = 1;
const BOLD = 2;

const LONGEST_LINE = 20_000;
const LINE_MS = 500;
const TYPE_NAME = /\b[A-Z]\w*[a-z]\w*/g;

const FENCED = [
  "css",
  "diff",
  "docker",
  "go",
  "html",
  "javascript",
  "json",
  "python",
  "rust",
  "shellscript",
  "sql",
  "tsx",
  "typescript",
  "yaml",
];

const INSIDE: Record<string, string[]> = {
  astro: ["scss"],
  markdown: FENCED,
  mdx: FENCED,
  svelte: ["scss"],
  vue: ["scss", "tsx", "yaml"],
};

let engine: ReturnType<typeof createOnigurumaEngine> | undefined;
const grammars = new Map<string, Promise<SyntaxGrammar>>();

// No grammar knows that an imported or a dotted name is a type, so a name with a capital is drawn as one.
const withTypes = (line: string, tokens: SyntaxToken[]): SyntaxToken[] =>
  tokens.flatMap((token, index) => {
    if (token.role !== "name") return [token];
    const text = line.slice(token.at, tokens[index + 1]?.at);
    const types = [...text.matchAll(TYPE_NAME)].flatMap((found): SyntaxToken[] => {
      const at = token.at + found.index;
      return [
        { ...token, at, role: "type" },
        { ...token, at: at + found[0].length },
      ];
    });
    return types[0]?.at === token.at ? types : [token, ...types];
  });

const sourceOf = (id: string): LanguageInput => {
  const language = SyntaxLanguages.byName.get(id);
  if (!language) throw new Error(`Syntax: no grammar called ${id}`);
  return language.import;
};

// A language that loads later reloads those it can stand inside, which breaks a grammar in use. So each has its own.
const grammarOf = async (id: string): Promise<SyntaxGrammar> => {
  engine ??= createOnigurumaEngine(import("shiki/wasm"));
  const highlighter = await createHighlighterCore({
    engine,
    langs: [TAILWIND, ...[...(INSIDE[id] ?? []), id].map(sourceOf)],
    themes: [SyntaxRoles.THEME],
    warnings: false,
  });
  const grammar = highlighter.getLanguage(id);
  const { colorMap } = highlighter.setTheme(SyntaxRoles.THEME.name);
  return {
    read: (line, state = INITIAL) => {
      if (line.length > LONGEST_LINE) return { state, tokens: [] };
      const { ruleStack, tokens } = grammar.tokenizeLine2(line, state, LINE_MS);
      const read = Array.from({ length: tokens.length / 2 }, (_, index): SyntaxToken => {
        const metadata = tokens[index * 2 + 1] ?? 0;
        const style = EncodedTokenMetadata.getFontStyle(metadata);
        return {
          at: tokens[index * 2] ?? 0,
          isBold: (style & BOLD) > 0,
          isItalic: (style & ITALIC) > 0,
          role: SyntaxRoles.roleOf(colorMap[EncodedTokenMetadata.getForeground(metadata)]),
        };
      });
      return { state: ruleStack, tokens: withTypes(line, read) };
    },
  };
};

const load = (id: string): Promise<SyntaxGrammar> => {
  const held = grammars.get(id) ?? grammarOf(id);
  grammars.set(id, held);
  return held;
};

export const SyntaxGrammars = { load };
