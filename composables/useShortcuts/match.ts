import { Key, Mod } from "../../types/keys";

export interface ParsedChord {
  key: Key;
  mods: ReadonlySet<Mod>;
}

export interface KeySnapshot {
  logical?: Key;
  mods: ReadonlySet<Mod>;
  physical?: Key;
}

const KEYS = new Set<string>(Key.values);
const MODS = new Set<string>(Mod.values);

const PUNCTUATION: Readonly<Record<string, Key>> = {
  "-": Key.Minus,
  ",": Key.Comma,
  ";": Key.Semicolon,
  ":": Key.Semicolon,
  "!": Key.Digit1,
  "?": Key.Slash,
  ".": Key.Period,
  "'": Key.Quote,
  '"': Key.Quote,
  "[": Key.BracketLeft,
  "]": Key.BracketRight,
  "{": Key.BracketLeft,
  "}": Key.BracketRight,
  "@": Key.Digit2,
  "*": Key.Digit8,
  "/": Key.Slash,
  "\\": Key.Backslash,
  "&": Key.Digit7,
  "#": Key.Digit3,
  "%": Key.Digit5,
  "`": Key.Backquote,
  "~": Key.Backquote,
  "+": Key.Equal,
  "<": Key.Comma,
  "=": Key.Equal,
  ">": Key.Period,
  "|": Key.Backslash,
  $: Key.Digit4,
  "^": Key.Digit6,
  _: Key.Minus,
  "(": Key.Digit9,
  ")": Key.Digit0,
};

export const APPLE =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad|iPod/.test(navigator.platform || "");

/** `Mod` is the only token that depends on the machine, so resolve it once per lookup. */
function resolveMod(mod: Mod): Mod {
  if (mod !== Mod.Mod) return mod;
  return APPLE ? Mod.Meta : Mod.Ctrl;
}

export function parseCombo(combo: string): ParsedChord[] | undefined {
  const chords: ParsedChord[] = [];
  for (const raw of combo.trim().split(/\s+/)) {
    const parts = raw.split("+");
    const key = parts.pop();
    if (!key || !KEYS.has(key)) return undefined;
    const mods = new Set<Mod>();
    for (const part of parts) {
      if (!MODS.has(part)) return undefined;
      mods.add(resolveMod(part as Mod));
    }
    chords.push({ key: key as Key, mods });
  }
  return chords.length ? chords : undefined;
}

/** One spelling per combo, so the registry cannot hold `Mod+Shift+K` and `Shift+Mod+K` apart. */
export function canonical(chords: ParsedChord[]): string {
  return chords
    .map((chord) => {
      const mods = Mod.values.filter((mod) => chord.mods.has(mod));
      return [...mods, chord.key].join("+");
    })
    .join(" ");
}

function logicalKey(event: KeyboardEvent): Key | undefined {
  const raw = event.key;
  if (raw === " ") return Key.Space;
  if (raw.length === 1) {
    if (/[a-z]/i.test(raw)) return raw.toUpperCase() as Key;
    if (/[0-9]/.test(raw)) return `Digit${raw}` as Key;
    return PUNCTUATION[raw];
  }
  return KEYS.has(raw) ? (raw as Key) : undefined;
}

function physicalKey(event: KeyboardEvent): Key | undefined {
  const code = event.code;
  if (code.length === 4 && code.startsWith("Key")) return code.slice(3) as Key;
  return KEYS.has(code) ? (code as Key) : undefined;
}

export function snapshot(event: KeyboardEvent): KeySnapshot {
  const mods = new Set<Mod>();
  if (event.altKey) mods.add(Mod.Alt);
  if (event.ctrlKey) mods.add(Mod.Ctrl);
  if (event.metaKey) mods.add(Mod.Meta);
  if (event.shiftKey) mods.add(Mod.Shift);
  return { logical: logicalKey(event), mods, physical: physicalKey(event) };
}

function sameMods(a: ReadonlySet<Mod>, b: ReadonlySet<Mod>): boolean {
  if (a.size !== b.size) return false;
  for (const mod of a) if (!b.has(mod)) return false;
  return true;
}

export function chordMatches(chord: ParsedChord, snap: KeySnapshot): boolean {
  if (!sameMods(chord.mods, snap.mods)) return false;
  if (snap.logical === chord.key) return true;
  // Only Alt: Option rewrites the character, while elsewhere the physical name lands on the wrong printed key.
  return chord.mods.has(Mod.Alt) && snap.physical === chord.key;
}

/** Shift is excluded because it is how capitals are typed. */
export function firesWhileTyping(chord: ParsedChord): boolean {
  if (chord.key === Key.Escape) return true;
  for (const mod of chord.mods) if (mod !== Mod.Shift) return true;
  return false;
}
