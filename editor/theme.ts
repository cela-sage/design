import type * as MonacoApi from "monaco-editor";

import tokens from "../tokens.json";

export type EditorThemeName = "dark" | "light";

// Monaco takes only hex, so an Ink value, rgba included, becomes #rrggbbaa.
const hexOf = ({ name, theme, alpha = "" }: { name: string; theme: EditorThemeName; alpha?: string }): string => {
  const [token] = tokens.color.tokens.filter((one) => one.name === name);
  const value = token?.value;
  const color = typeof value === "string" ? value : value?.[theme];
  if (!color) throw new Error(`EditorTheme: Ink has no colour ${name}`);
  if (color.startsWith("#")) return `${color}${alpha}`;
  const [r = 0, g = 0, b = 0, a = 1] = (/\(([^)]+)\)/.exec(color)?.[1] ?? "").split(",").map(Number);
  const byte = (n: number): string => Math.round(n).toString(16).padStart(2, "0");
  return `#${byte(r)}${byte(g)}${byte(b)}${byte(a * 255)}`;
};

// Monaco stacks a changed word's tint on its line's, so one diff token reads a step stronger on the word.
const colorsOf = (theme: EditorThemeName): MonacoApi.editor.IColors => {
  const of = (name: string, alpha?: string): string => hexOf({ alpha, name, theme });
  return {
    "diffEditor.diagonalFill": of("line-strong", "5c"),
    "diffEditor.insertedLineBackground": of("diff-add-bg"),
    "diffEditor.insertedTextBackground": of("diff-add-bg"),
    "diffEditor.removedLineBackground": of("diff-remove-bg"),
    "diffEditor.removedTextBackground": of("diff-remove-bg"),
    "diffEditor.unchangedRegionBackground": of("surface"),
    "diffEditor.unchangedRegionForeground": of("ink-tertiary"),
    "editor.background": of("surface-raised"),
    "editor.findMatchBackground": of("code-number", "44"),
    "editor.foreground": of("ink"),
    "editor.lineHighlightBackground": of("line"),
    "editor.selectionBackground": of("ink", "33"),
    "editor.selectionHighlightBackground": of("ink", "1a"),
    "editor.wordHighlightBackground": of("ink", "1a"),
    "editorBracketMatch.background": of("line"),
    "editorBracketMatch.border": of("line-strong"),
    "editorCursor.foreground": of("ink"),
    "editorGutter.background": of("surface-raised"),
    "editorHoverWidget.background": of("surface"),
    "editorHoverWidget.border": of("line"),
    "editorIndentGuide.background1": of("line"),
    "editorLineNumber.activeForeground": of("ink"),
    "editorLineNumber.foreground": of("ink-tertiary"),
    "editorSuggestWidget.background": of("surface"),
    "editorSuggestWidget.selectedBackground": of("line"),
    "editorWhitespace.foreground": of("ink", "1d"),
    "editorWidget.background": of("surface"),
    "scrollbarSlider.activeBackground": of("ink-tertiary", "99"),
    "scrollbarSlider.background": of("ink-tertiary", "4d"),
    "scrollbarSlider.hoverBackground": of("ink-tertiary", "80"),
  };
};

const themeOf = (theme: EditorThemeName): MonacoApi.editor.IStandaloneThemeData => {
  const roles: [token: string, color: string, fontStyle?: string][] = [
    ["", "ink"],
    ["comment", "code-comment"],
    ["keyword", "code-keyword"],
    ["keyword.json", "code-type"],
    ["keyword.md", "code-keyword"],
    ["operator", "ink"],
    ["delimiter", "ink"],
    ["string", "code-string"],
    ["string.escape", "code-number"],
    ["string.key.json", "code-function"],
    ["string.link", "code-function"],
    ["regexp", "code-number"],
    ["number", "code-number"],
    ["constant", "code-number"],
    ["type", "code-type"],
    ["identifier", "ink"],
    ["variable", "ink"],
    ["variable.predefined", "code-type"],
    ["predefined", "code-function"],
    ["annotation", "code-function"],
    ["tag", "code-keyword"],
    ["metatag", "code-keyword"],
    ["key", "code-function"],
    ["attribute.name", "code-function"],
    ["attribute.name.css", "ink"],
    ["attribute.value", "code-string"],
    ["invalid", "code-error"],
    ["emphasis", "ink", "italic"],
    ["strong", "ink", "bold"],
  ];
  return {
    base: theme === "dark" ? "vs-dark" : "vs",
    colors: colorsOf(theme),
    inherit: true,
    rules: roles.map(([token, color, fontStyle]) => ({
      foreground: hexOf({ name: color, theme }).slice(1),
      token,
      ...(fontStyle ? { fontStyle } : {}),
    })),
  };
};

const nameOf = (theme: EditorThemeName): string => `ink-${theme}`;

const THEMES: EditorThemeName[] = ["dark", "light"];

export const EditorTheme = { nameOf, themeOf, THEMES };
