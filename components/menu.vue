<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, ref, useId, useTemplateRef, watch } from "vue";

import Icon from "./icon.vue";

export interface MenuAction {
  danger?: boolean;
  disabled?: boolean;
  id: string;
  kbd?: string;
  label: string;
}
export type MenuEntry = { separator: true } | MenuAction;

const {
  align = "start",
  ariaLabel = "More actions",
  id: given,
  items,
  label,
  size = "md",
  variant = "secondary",
} = defineProps<{
  align?: "end" | "start";
  ariaLabel?: string;
  id?: string;
  items: MenuEntry[];
  label?: string;
  size?: "lg" | "md" | "sm";
  variant?: "ghost" | "primary" | "secondary";
}>();

const emit = defineEmits<{ select: [id: string] }>();

const open = defineModel<boolean>("open", { default: false });
const id = given ?? useId();
const at = ref(-1);
const root = useTemplateRef<HTMLDivElement>("root");
const trigger = useTemplateRef<HTMLButtonElement>("trigger");
const list = useTemplateRef<HTMLDivElement>("list");
const live = computed(() => items.filter((item): item is MenuAction => !("separator" in item)));

const close = (refocus: boolean): void => {
  open.value = false;
  at.value = -1;
  if (refocus) trigger.value?.focus();
};

const step = (from: number, by: number): number => {
  const total = live.value.length;
  let index = from;
  for (let tries = 0; tries < total; tries += 1) {
    index = (index + by + total) % total;
    if (!live.value[index]?.disabled) return index;
  }
  return -1;
};

const MOVES: Record<string, (from: number) => number> = {
  ArrowDown: (from) => step(from, 1),
  ArrowUp: (from) => step(Math.max(from, 0), -1),
  End: () => step(0, -1),
  Home: () => step(-1, 1),
};

const away = (event: PointerEvent): void => {
  if (root.value && !event.composedPath().includes(root.value)) close(false);
};

watch(open, (isOpen) => {
  if (isOpen) document.addEventListener("pointerdown", away);
  else document.removeEventListener("pointerdown", away);
});
onBeforeUnmount(() => document.removeEventListener("pointerdown", away));

watch([open, at], async () => {
  if (!open.value || at.value < 0) return;
  await nextTick();
  list.value?.querySelectorAll<HTMLElement>('[role="menuitem"]')[at.value]?.focus();
});

const onTriggerKey = (event: KeyboardEvent): void => {
  if (!["ArrowDown", "Enter", " "].includes(event.key)) return;
  event.preventDefault();
  open.value = true;
  at.value = step(-1, 1);
};

const onListKey = (event: KeyboardEvent): void => {
  if (event.key === "Tab") return close(false);
  const move = MOVES[event.key];
  if (!move && event.key !== "Escape") return;
  event.preventDefault();
  if (!move) return close(true);
  at.value = move(at.value);
};

const choose = (item: MenuAction): void => {
  close(true);
  emit("select", item.id);
};
</script>

<template>
  <div ref="root" class="ink-menu">
    <button
      ref="trigger"
      :aria-controls="open ? id : undefined"
      :aria-expanded="open"
      :aria-label="label ? undefined : ariaLabel"
      :class="[`ink-btn--${variant}`, `ink-btn--${size}`, { 'ink-btn--icon': !label }]"
      aria-haspopup="menu"
      class="ink-btn"
      type="button"
      @click="open ? close(false) : (open = true)"
      @keydown="onTriggerKey"
    >
      {{ label }}
      <Icon :name="label ? 'chevronDown' : 'more'" />
    </button>
    <div
      v-if="open"
      :id="id"
      ref="list"
      :class="{ 'ink-menu__list--end': align === 'end' }"
      class="ink-menu__list"
      role="menu"
      @keydown="onListKey"
    >
      <template v-for="(item, index) in items" :key="'separator' in item ? `separator-${index}` : item.id">
        <div v-if="'separator' in item" class="ink-menu__sep" role="separator" />
        <button
          v-else
          :class="{ 'ink-menu__item--danger': item.danger }"
          :disabled="item.disabled"
          class="ink-menu__item"
          role="menuitem"
          tabindex="-1"
          type="button"
          @click="choose(item)"
        >
          <span class="ink-menu__label">{{ item.label }}</span>
          <kbd v-if="item.kbd" class="ink-kbd">{{ item.kbd }}</kbd>
        </button>
      </template>
    </div>
  </div>
</template>
