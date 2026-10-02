import { Active, LAYER_ORDER, Layer, Phase } from "../../types/keys";
import { shallowRef, toValue, type MaybeRefOrGetter, type ShallowRef } from "vue";

import { canonical, type ParsedChord } from "./match";


/** Returning `false` declines the key, so the search carries on below this binding. */
export type ShortcutHandler = (event: KeyboardEvent, phase: Phase) => unknown;

export interface ShortcutSpec {
  hold?: boolean;
  inInput?: boolean;
  label?: string;
  preventDefault?: boolean;
  repeat?: boolean;
  run: ShortcutHandler;
  when?: MaybeRefOrGetter<boolean>;
}

export type Shortcut = ShortcutHandler | ShortcutSpec;

export interface ShortcutScope {
  activeOn: Active;
  group?: string;
  layer: Layer;
  target?: () => HTMLElement | undefined;
  when?: MaybeRefOrGetter<boolean>;
}

export interface Binding {
  chords: ParsedChord[];
  combo: string;
  hold: boolean;
  id: number;
  inInput: boolean;
  label?: string;
  preventDefault: boolean;
  repeat: boolean;
  run: ShortcutHandler;
  scope: ShortcutScope;
  seq: number;
  when?: MaybeRefOrGetter<boolean>;
}

const bindings = shallowRef<Binding[]>([]);
let nextId = 0;
let nextSeq = 0;

export function bindingsRef(): ShallowRef<Binding[]> {
  return bindings;
}

export function addBindings(
  entries: { chords: ParsedChord[]; spec: ShortcutSpec }[],
  scope: ShortcutScope,
): () => void {
  const seq = nextSeq++;
  const added = entries.map(({ chords, spec }) => {
    const {
      hold = false,
      inInput = false,
      label,
      preventDefault = true,
      repeat = false,
      run,
      when,
    } = spec;
    return {
      chords,
      combo: canonical(chords),
      hold,
      id: nextId++,
      inInput,
      label,
      preventDefault,
      repeat,
      run,
      scope,
      seq,
      when,
    };
  });
  bindings.value = [...bindings.value, ...added];
  const ids = new Set(added.map((binding) => binding.id));
  return () => {
    bindings.value = bindings.value.filter((binding) => !ids.has(binding.id));
  };
}

function scopeIsLive(scope: ShortcutScope): boolean {
  if (scope.when && !toValue(scope.when)) return false;
  if (!scope.target) return true;
  const el = scope.target();
  if (!el?.isConnected) return false;
  if (scope.activeOn === Active.Hover) return el.matches(":hover");
  const focused = el.contains(document.activeElement);
  if (scope.activeOn === Active.Focus) return focused;
  return focused || el.matches(":hover");
}

/** Highest layer first, then newest scope first, so a menu opened inside a popover wins. */
export function liveBindings(): Binding[] {
  const live = bindings.value.filter(
    (binding) =>
      scopeIsLive(binding.scope) && (!binding.when || toValue(binding.when)),
  );
  return live.sort((a, b) => {
    const layer =
      LAYER_ORDER.indexOf(a.scope.layer) - LAYER_ORDER.indexOf(b.scope.layer);
    return layer !== 0 ? layer : b.seq - a.seq;
  });
}
