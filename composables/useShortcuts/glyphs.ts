import { Key, Mod } from "../../types/keys";
import { APPLE, parseCombo } from "./match";


const APPLE_MODS: Readonly<Record<string, string>> = {
  [Mod.Alt]: "⌥",
  [Mod.Ctrl]: "⌃",
  [Mod.Meta]: "⌘",
  [Mod.Shift]: "⇧",
};

const OTHER_MODS: Readonly<Record<string, string>> = {
  [Mod.Alt]: "Alt",
  [Mod.Ctrl]: "Ctrl",
  [Mod.Meta]: "Win",
  [Mod.Shift]: "Shift",
};

const KEY_GLYPHS: Readonly<Partial<Record<Key, string>>> = {
  [Key.ArrowDown]: "↓",
  [Key.ArrowLeft]: "←",
  [Key.ArrowRight]: "→",
  [Key.ArrowUp]: "↑",
  [Key.Backquote]: "`",
  [Key.Backslash]: "\\",
  [Key.Backspace]: APPLE ? "⌫" : "Backspace",
  [Key.BracketLeft]: "[",
  [Key.BracketRight]: "]",
  [Key.Comma]: ",",
  [Key.Enter]: APPLE ? "↩" : "Enter",
  [Key.Equal]: "=",
  [Key.Escape]: "Esc",
  [Key.Minus]: "-",
  [Key.Period]: ".",
  [Key.Quote]: "'",
  [Key.Semicolon]: ";",
  [Key.Slash]: "/",
  [Key.Space]: "Space",
};

function keyGlyph(key: Key): string {
  const glyph = KEY_GLYPHS[key];
  if (glyph) return glyph;
  return key.startsWith("Digit") ? key.slice(5) : key;
}

/** Renders a combo the way the reader's own keyboard is labelled. */
export function comboGlyphs(combo: string): string[][] {
  const chords = parseCombo(combo);
  if (!chords) return [];
  const mods = APPLE ? APPLE_MODS : OTHER_MODS;
  return chords.map((chord) => [
    ...Mod.values
      .filter((mod) => chord.mods.has(mod))
      .map((mod) => mods[mod] ?? mod),
    keyGlyph(chord.key),
  ]);
}
