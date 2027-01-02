import { SyntaxGrammars, type SyntaxGrammar, type SyntaxLine, type SyntaxToken } from "./grammar";
import { SyntaxLanguages } from "./languages";
import { SyntaxRoles, type SyntaxRole } from "./roles";

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

const escape = (text: string): string => text.replace(/[&<>"']/g, (sign) => ENTITIES[sign] ?? sign);

const styleOf = ({ isBold, isItalic, role }: SyntaxToken): string =>
  [
    role !== "text" && role !== "name" && `color:var(--${SyntaxRoles.colorOf(role)})`,
    isBold && "font-weight:600",
    isItalic && "font-style:italic",
  ]
    .filter(Boolean)
    .join(";");

const lineOf = (text: string, tokens: SyntaxToken[]): string =>
  tokens
    .map((token, index) => {
      const words = escape(text.slice(token.at, tokens[index + 1]?.at));
      const style = styleOf(token);
      return style && words.trim() ? `<span style="${style}">${words}</span>` : words;
    })
    .join("") || escape(text);

interface ReadLine {
  html: string;
  state: SyntaxLine["state"];
  text: string;
}

const VUE_BLOCK = /^<(docs|i18n|script|style|template)\b/m;

// A few lines of a Vue file say nothing of the block they stood in, so it is told by how they begin.
const openingOf = (id: string, text: string): string | undefined => {
  if (id !== "vue" || VUE_BLOCK.test(text)) return undefined;
  return /^\s*(<|\{\{)/.test(text) ? "<template>" : '<script lang="ts">';
};

/** Reads a text that grows or changes: only the lines from the first one that differs are read again. */
const reader = (language?: string): ((text: string) => Promise<string>) => {
  const id = SyntaxLanguages.idOf(language ?? "");
  let opening: string | undefined;
  let held: ReadLine[] = [];
  return async (text) => {
    if (!id) return escape(text);
    const grammar = await SyntaxGrammars.load(id);
    const lines = text.split("\n");
    const opens = openingOf(id, text);
    const changed = opens === opening ? lines.findIndex((line, index) => line !== held[index]?.text) : 0;
    held = held.slice(0, changed < 0 ? lines.length : changed);
    opening = opens;
    const begin = opens ? grammar.read(opens).state : undefined;
    for (const line of lines.slice(held.length)) {
      const { state, tokens } = grammar.read(line, held.at(-1)?.state ?? begin);
      held.push({ html: lineOf(line, tokens), state, text: line });
    }
    return held.map(({ html }) => html).join("\n");
  };
};

const html = ({ language, text }: { language?: string; text: string }): Promise<string> => reader(language)(text);

export const Syntax = {
  html,
  languageOf: SyntaxLanguages.ofPath,
  languages: SyntaxLanguages.ids,
  load: SyntaxGrammars.load,
  reader,
};
export { SyntaxRoles, type SyntaxGrammar, type SyntaxLine, type SyntaxRole, type SyntaxToken };
