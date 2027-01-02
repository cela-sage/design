import type * as MonacoApi from "monaco-editor";

import { Syntax, type SyntaxGrammar, type SyntaxToken } from "../syntax";
import { EditorTheme } from "./theme";

type State = NonNullable<Parameters<SyntaxGrammar["read"]>[1]>;

interface LineState extends MonacoApi.languages.IState {
  stack?: State;
}

const MONACO_IDS: Record<string, string> = {
  docker: "dockerfile",
  json5: "json",
  jsonc: "json",
  shellscript: "shell",
};

const GRAMMARS: Record<string, string> = { json: "jsonc" };

const MARKUP = ["astro", "svelte", "vue"];

const PAIRS = [
  { close: "}", open: "{" },
  { close: "]", open: "[" },
  { close: ")", open: "(" },
  { close: '"', open: '"' },
  { close: "'", open: "'" },
  { close: "`", open: "`" },
];

const COMMENTS: Record<string, MonacoApi.languages.CommentRule> = {
  astro: { blockComment: ["<!--", "-->"] },
  dotenv: { lineComment: "#" },
  make: { lineComment: "#" },
  nix: { lineComment: "#" },
  prisma: { lineComment: "//" },
  svelte: { blockComment: ["<!--", "-->"] },
  toml: { lineComment: "#" },
  tsx: { blockComment: ["/*", "*/"], lineComment: "//" },
  vue: { blockComment: ["<!--", "-->"] },
  zig: { lineComment: "//" },
};

const stateOf = (stack?: State): LineState => ({
  clone: () => stateOf(stack),
  equals: (other: LineState) => other.stack === stack || (!!stack && !!other.stack?.equals(stack)),
  stack,
});

const scopeOf = ({ isBold, isItalic, role }: SyntaxToken): string => {
  if (role !== "text") return EditorTheme.tokenOf(role);
  if (isBold) return "ink.bold";
  return isItalic ? "ink.italic" : EditorTheme.tokenOf(role);
};

const providerOf = (grammar: SyntaxGrammar): MonacoApi.languages.TokensProvider => ({
  getInitialState: () => stateOf(),
  tokenize: (line, from: LineState) => {
    const { state, tokens } = grammar.read(line, from.stack);
    return {
      endState: stateOf(state),
      tokens: tokens.map((token) => ({ scopes: scopeOf(token), startIndex: token.at })),
    };
  },
});

const idOf = (language: string): string => MONACO_IDS[language] ?? language;

const ofPath = (path: string): string | undefined => {
  const language = Syntax.languageOf(path);
  return language ? idOf(language) : undefined;
};

// A language Monaco doesn't ship still has to be known to it, and each grammar loads when its first file opens.
const register = (monaco: typeof MonacoApi): void => {
  const shipped = new Set(monaco.languages.getLanguages().map((one) => one.id));
  for (const id of new Set(Syntax.languages.map(idOf))) {
    const grammar = GRAMMARS[id] ?? Syntax.languages.find((language) => language === id || MONACO_IDS[language] === id);
    if (!grammar) continue;
    if (!shipped.has(id)) {
      monaco.languages.register({ id });
      monaco.languages.setLanguageConfiguration(id, {
        autoClosingPairs: PAIRS,
        brackets: [
          ["{", "}"],
          ["[", "]"],
          ["(", ")"],
        ],
        comments: COMMENTS[id],
      });
    }
    monaco.languages.registerTokensProviderFactory(id, {
      create: async () => providerOf(await Syntax.load(grammar)),
    });
  }
  for (const id of MARKUP) monaco.html.registerHTMLLanguageService(id);
};

export const EditorLanguages = { MARKUP, ofPath, register };
