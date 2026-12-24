<script lang="ts" setup>
import type { IconName } from "../utils/icons";

import Icon from "./icon.vue";

const {
  caret = false,
  dot = false,
  icon,
  label,
  mono = false,
  pressed = undefined,
  value,
} = defineProps<{
  caret?: boolean;
  dot?: boolean;
  icon?: IconName;
  label?: string;
  mono?: boolean;
  pressed?: boolean;
  value?: number | string;
}>();
</script>

<template>
  <button :aria-pressed="pressed" :class="{ 'ink-chip--mono': mono }" class="ink-chip" type="button">
    <slot name="lead">
      <span v-if="dot" aria-hidden="true" class="ink-chip__dot" />
      <Icon v-if="icon" :name="icon" :size="14" />
    </slot>
    <span v-if="label" class="ink-chip__label">{{ label }}</span>
    <slot>
      <span class="ink-chip__value">{{ value }}</span>
    </slot>
    <Icon v-if="caret" :size="14" name="chevronDown" />
  </button>
</template>

<style scoped>
.ink-chip {
  appearance: none;
  -webkit-appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: var(--control-sm);
  padding: 0 10px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--ink-fill, var(--surface-raised));
  color: var(--ink-secondary);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-chip:hover {
  background: var(--line);
}
.ink-chip__value {
  color: var(--ink);
  font-weight: 500;
}
.ink-chip__dot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ink);
}
.ink-chip :deep(.ink-icon) {
  color: var(--ink-tertiary);
}
.ink-chip--mono .ink-chip__value {
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 400;
}
/* Ink on a full line-strong fill is 3.8:1, so a pressed chip steps toward the canvas until its words hold 4.5:1. */
.ink-chip[aria-pressed="true"] {
  background: color-mix(in srgb, var(--line-strong) 84%, var(--canvas));
  color: var(--ink);
}
</style>
