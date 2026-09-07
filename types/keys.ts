import { Enum, type EnumOf } from "./enum";

/** `Mod` is the only member that resolves at match time: Command on Apple, Control elsewhere. */
export const Mod = Enum({
  Alt: "Alt",
  Ctrl: "Ctrl",
  Meta: "Meta",
  Mod: "Mod",
  Shift: "Shift",
});
export type Mod = EnumOf<typeof Mod>;

/** Named after the physical key, so `A` is the key printed A and never the character it emits. */
export const Key = Enum({
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  E: "E",
  F: "F",
  G: "G",
  H: "H",
  I: "I",
  J: "J",
  K: "K",
  L: "L",
  M: "M",
  N: "N",
  O: "O",
  P: "P",
  Q: "Q",
  R: "R",
  S: "S",
  T: "T",
  U: "U",
  V: "V",
  W: "W",
  X: "X",
  Y: "Y",
  Z: "Z",
  Digit0: "Digit0",
  Digit1: "Digit1",
  Digit2: "Digit2",
  Digit3: "Digit3",
  Digit4: "Digit4",
  Digit5: "Digit5",
  Digit6: "Digit6",
  Digit7: "Digit7",
  Digit8: "Digit8",
  Digit9: "Digit9",
  F1: "F1",
  F2: "F2",
  F3: "F3",
  F4: "F4",
  F5: "F5",
  F6: "F6",
  F7: "F7",
  F8: "F8",
  F9: "F9",
  F10: "F10",
  F11: "F11",
  F12: "F12",
  ArrowUp: "ArrowUp",
  ArrowDown: "ArrowDown",
  ArrowLeft: "ArrowLeft",
  ArrowRight: "ArrowRight",
  Enter: "Enter",
  Escape: "Escape",
  Space: "Space",
  Tab: "Tab",
  Backspace: "Backspace",
  Delete: "Delete",
  Home: "Home",
  End: "End",
  PageUp: "PageUp",
  PageDown: "PageDown",
  Insert: "Insert",
  Slash: "Slash",
  Backslash: "Backslash",
  Comma: "Comma",
  Period: "Period",
  Semicolon: "Semicolon",
  Quote: "Quote",
  BracketLeft: "BracketLeft",
  BracketRight: "BracketRight",
  Minus: "Minus",
  Equal: "Equal",
  Backquote: "Backquote",
});
export type Key = EnumOf<typeof Key>;

/** Dispatch searches the highest occupied layer first, so a menu beats the popover under it. */
export const Layer = Enum({
  Base: "Base",
  Modal: "Modal",
  Overlay: "Overlay",
  Surface: "Surface",
});
export type Layer = EnumOf<typeof Layer>;

export const LAYER_ORDER: readonly Layer[] = [
  Layer.Modal,
  Layer.Overlay,
  Layer.Surface,
  Layer.Base,
];

export const Phase = Enum({
  Down: "Down",
  Up: "Up",
});
export type Phase = EnumOf<typeof Phase>;

/** What makes an element-scoped binding live: focus inside it, the pointer over it, or either. */
export const Active = Enum({
  Either: "Either",
  Focus: "Focus",
  Hover: "Hover",
});
export type Active = EnumOf<typeof Active>;

type IsChord<S extends string> = S extends `${infer M}+${infer R}`
  ? M extends Mod
    ? IsChord<R>
    : false
  : S extends Key
    ? true
    : false;

// Enumerating every legal combo is 4,864 members before sequences and 23.7M after,
// which trips TS2590. Parsing the string instead costs nothing and keeps sequences.
export type IsCombo<S extends string> = S extends `${infer H} ${infer T}`
  ? IsChord<H> extends true
    ? IsCombo<T>
    : false
  : IsChord<S>;
