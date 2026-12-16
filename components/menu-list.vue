<script lang="ts" setup>
import { inject, onMounted, useTemplateRef } from "vue";

import { PopoverScope } from "../utils/popover";

const { autofocus = true, label } = defineProps<{ autofocus?: boolean; label?: string }>();

const ROW = '[role^="menuitem"]:not(:disabled):not([aria-disabled="true"])';

const list = useTemplateRef<HTMLDivElement>("list");
const scope = inject(PopoverScope, undefined);

const rows = (): HTMLElement[] => [...(list.value?.querySelectorAll<HTMLElement>(ROW) ?? [])];

const MOVES: Record<string, (at: number, total: number) => number> = {
  ArrowDown: (at, total) => (at + 1) % total,
  ArrowUp: (at, total) => (at < 0 ? total - 1 : (at - 1 + total) % total),
  End: (_, total) => total - 1,
  Home: () => 0,
};

const onKey = (event: KeyboardEvent): void => {
  if (event.key === "Tab") return scope?.close();
  const move = MOVES[event.key];
  const all = rows();
  if (!move || !all.length) return;
  const isField = event.target instanceof HTMLInputElement;
  if (isField && (event.key === "Home" || event.key === "End")) return;
  event.preventDefault();
  event.stopPropagation();
  const at = all.findIndex((row) => row === document.activeElement);
  all[move(at, all.length)]?.focus();
};

onMounted(() => {
  if (!autofocus) return;
  const first = list.value?.querySelector<HTMLElement>(`input, ${ROW}[aria-checked="true"]`) ?? list.value;
  first?.focus({ preventScroll: true });
});
</script>

<template>
  <div ref="list" :aria-label="label" class="ink-menu__list" role="menu" tabindex="-1" @keydown="onKey">
    <slot />
  </div>
</template>
