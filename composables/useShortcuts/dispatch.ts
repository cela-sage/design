import { Phase } from "../../types/keys";
import { isEditableTarget } from "../../utils/dom";
import {
  chordMatches,
  firesWhileTyping,
  type KeySnapshot,
  snapshot,
} from "./match";
import { type Binding, bindingsRef, liveBindings } from "./registry";


// An interaction timeout, not a motion duration: nothing animates, so it stays
// out of the --duration-* ladder (see cela/CLAUDE.md).
const SEQUENCE_WINDOW_MS = 900;

let buffer: KeySnapshot[] = [];
let bufferTimer: ReturnType<typeof setTimeout> | undefined;
const held = new Map<string, Binding[]>();

function clearBuffer(): void {
  buffer = [];
  if (bufferTimer) clearTimeout(bufferTimer);
  bufferTimer = undefined;
}

function armBuffer(): void {
  if (bufferTimer) clearTimeout(bufferTimer);
  bufferTimer = setTimeout(clearBuffer, SEQUENCE_WINDOW_MS);
}

function isTextEntry(event: KeyboardEvent): boolean {
  const [target] = event.composedPath();
  return isEditableTarget(target ?? event.target);
}

function prefixOf(binding: Binding, pressed: KeySnapshot[]): boolean {
  return pressed.every((snap, i) => {
    const chord = binding.chords[i];
    return !!chord && chordMatches(chord, snap);
  });
}

function releaseHeld(code: string, event: KeyboardEvent): void {
  const bindings = held.get(code);
  if (!bindings) return;
  held.delete(code);
  for (const binding of bindings) run(binding, event, Phase.Up);
}

function releaseEverything(): void {
  if (!held.size) return;
  const event = new KeyboardEvent("keyup");
  for (const code of [...held.keys()]) releaseHeld(code, event);
}

function run(binding: Binding, event: KeyboardEvent, phase: Phase): boolean {
  try {
    return binding.run(event, phase) !== false;
  } catch (error) {
    console.error(`[shortcuts] ${binding.combo} threw`, error);
    return true;
  }
}

function onKeyDown(event: KeyboardEvent): void {
  // A composing IME sends keydowns whose key is meaningless, and AltGr is text entry.
  if (event.isComposing || event.getModifierState("AltGraph")) return;

  const pressed = [...buffer, snapshot(event)];
  const typing = isTextEntry(event);
  let prefixLives = false;

  for (const binding of liveBindings()) {
    if (!prefixOf(binding, pressed)) continue;
    if (binding.chords.length > pressed.length) {
      prefixLives = true;
      continue;
    }
    if (event.repeat && !binding.repeat) continue;
    const last = binding.chords[binding.chords.length - 1];
    if (typing && !binding.inInput && !(last && firesWhileTyping(last)))
      continue;

    if (!run(binding, event, Phase.Down)) continue;
    if (binding.preventDefault) event.preventDefault();
    if (binding.hold)
      held.set(event.code, [...(held.get(event.code) ?? []), binding]);
    clearBuffer();
    return;
  }

  if (prefixLives) {
    buffer = pressed;
    armBuffer();
    return;
  }
  clearBuffer();
}

function onKeyUp(event: KeyboardEvent): void {
  releaseHeld(event.code, event);
}

// A window that loses focus mid-hold never sees keyup, which used to leave the
// canvas stuck in pan mode.
function onBlur(): void {
  releaseEverything();
  clearBuffer();
}

function onVisibility(): void {
  if (document.hidden) onBlur();
}

let listening = false;

/** One listener for the whole app, attached on the first binding and dropped with the last. */
export function attach(): void {
  if (listening) return;
  listening = true;
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", onBlur);
  document.addEventListener("visibilitychange", onVisibility);
}

export function detachIfIdle(): void {
  if (!listening || bindingsRef().value.length) return;
  listening = false;
  document.removeEventListener("keydown", onKeyDown);
  document.removeEventListener("keyup", onKeyUp);
  window.removeEventListener("blur", onBlur);
  document.removeEventListener("visibilitychange", onVisibility);
  onBlur();
}
