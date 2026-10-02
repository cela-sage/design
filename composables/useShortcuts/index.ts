import { computed, isRef, onBeforeUnmount, onScopeDispose, toValue, useTemplateRef, type ComputedRef, type MaybeRefOrGetter } from "vue";
import { Active, Key, Layer, type IsCombo } from "../../types/keys";
import { attach, detachIfIdle } from "./dispatch";
import { comboGlyphs } from "./glyphs";
import { parseCombo, type ParsedChord } from "./match";
import {
  addBindings,
  bindingsRef,
  type Shortcut,
  type ShortcutScope,
  type ShortcutSpec,
} from "./registry";

export type { Shortcut, ShortcutSpec } from "./registry";


export type ShortcutMap<M> = {
  [K in keyof M]: K extends string
    ? IsCombo<K> extends true
      ? Shortcut
      : `not a shortcut: ${K}`
    : never;
};

export interface ShortcutOptions {
  activeOn?: Active;
  dismiss?: () => void;
  group?: string;
  layer?: Layer;
  when?: MaybeRefOrGetter<boolean>;
}

export interface ShortcutHandle {
  stop: () => void;
}

type Target = MaybeRefOrGetter<HTMLElement | null | undefined>; // external contract: useTemplateRef resolves to null before mount

function toSpec(value: Shortcut): ShortcutSpec {
  return typeof value === "function" ? { run: value } : value;
}

function build(
  map: Record<string, unknown>,
  options: ShortcutOptions,
): { chords: ParsedChord[]; spec: ShortcutSpec }[] {
  const entries: { chords: ParsedChord[]; spec: ShortcutSpec }[] = [];
  for (const [combo, value] of Object.entries(map)) {
    const chords = parseCombo(combo);
    if (!chords) {
      console.warn(`[shortcuts] ignoring unparseable combo "${combo}"`);
      continue;
    }
    entries.push({ chords, spec: toSpec(value as Shortcut) });
  }
  if (options.dismiss) {
    const chords = parseCombo(Key.Escape);
    if (chords) entries.push({ chords, spec: { run: options.dismiss } });
  }
  return entries;
}

export function useShortcuts<M extends Record<string, unknown>>(
  map: M & ShortcutMap<M>,
  options?: ShortcutOptions,
): ShortcutHandle;
export function useShortcuts<M extends Record<string, unknown>>(
  target: Target,
  map: M & ShortcutMap<M>,
  options?: ShortcutOptions,
): ShortcutHandle;
export function useShortcuts(
  a: Target | Record<string, unknown>,
  b?: Record<string, unknown> | ShortcutOptions,
  c?: ShortcutOptions,
): ShortcutHandle {
  const scoped =
    typeof a === "function" || isRef(a) || a instanceof HTMLElement;
  const target = scoped ? (a as Target) : undefined;
  const map = (scoped ? b : a) as Record<string, unknown>;
  const options = (scoped ? c : (b as ShortcutOptions)) ?? {};

  const scope: ShortcutScope = {
    activeOn: options.activeOn ?? Active.Either,
    group: options.group,
    layer: options.layer ?? Layer.Base,
    target: target ? () => toValue(target) ?? undefined : undefined,
    when: options.when,
  };

  const remove = addBindings(build(map, options), scope);
  attach();

  let stopped = false;
  const stop = (): void => {
    if (stopped) return;
    stopped = true;
    remove();
    detachIfIdle();
  };

  // Not onBeforeUnmount: a composable can be called inside a detached effect scope.
  onScopeDispose(stop, true);
  return { stop };
}

export interface ShortcutEntry {
  combo: string;
  glyphs: string[][];
  label: string;
}

export interface ShortcutGroup {
  items: ShortcutEntry[];
  name: string;
}

export function useShortcutRegistry(): {
  groups: ComputedRef<ShortcutGroup[]>;
} {
  const bindings = bindingsRef();
  return {
    groups: computed(() => {
      const byGroup = new Map<string, ShortcutEntry[]>();
      for (const binding of bindings.value) {
        if (!binding.label) continue;
        const name = binding.scope.group ?? "General";
        const list = byGroup.get(name) ?? [];
        list.push({
          combo: binding.combo,
          glyphs: comboGlyphs(binding.combo),
          label: binding.label,
        });
        byGroup.set(name, list);
      }
      return [...byGroup].map(([name, items]) => ({ items, name }));
    }),
  };
}
