const GLYPH: Readonly<Record<string, string>> = {
  alt: "⌥",
  backspace: "⌫",
  cmd: "⌘",
  command: "⌘",
  control: "⌃",
  ctrl: "⌃",
  delete: "⌦",
  down: "↓",
  enter: "↵",
  escape: "esc",
  left: "←",
  opt: "⌥",
  option: "⌥",
  return: "↵",
  right: "→",
  shift: "⇧",
  tab: "⇥",
  up: "↑",
};

const KEYS = /\{([^}]+)\}/g;

export type TipPart = string | string[];

export function keycaps(keys: string): string[] {
  return keys
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => GLYPH[token.toLowerCase()] ?? token);
}

export function tipParts(tip: string): TipPart[] {
  return tip
    .split(KEYS)
    .map((part, index) => (index % 2 ? keycaps(part) : part))
    .filter((part) => part.length > 0);
}

export function tipText(tip: string): string {
  return tipParts(tip)
    .map((part) => (Array.isArray(part) ? part.join("") : part))
    .join("");
}
