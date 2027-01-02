<script lang="ts" setup>
import type { IconName } from "../utils/icons";

import Icon from "./icon.vue";

const {
  disabled = false,
  icon,
  label,
  tone,
} = defineProps<{
  disabled?: boolean;
  icon?: IconName;
  label: string;
  /** How it stands, as the colour of its icon: ready or passed, stuck or failed, still running, merged or solved. `quiet` is for one that asks for nothing yet, such as a draft. */
  tone?: "danger" | "merged" | "pending" | "quiet" | "success";
}>();
defineSlots<{ default?: () => unknown; lead?: () => unknown }>();
</script>

<template>
  <button :data-tone="tone" :disabled="disabled" class="ink-attachment" type="button">
    <span v-if="icon || $slots.lead" class="ink-attachment__lead">
      <slot name="lead"><Icon v-if="icon" :name="icon" :size="16" /></slot>
    </span>
    <span class="ink-attachment__label">{{ label }}</span>
    <span v-if="$slots.default" class="ink-attachment__detail"><slot /></span>
  </button>
</template>

<style scoped>
/* It stands on a bubble of any colour, so its fill and its quieter words are ink over whatever is under it. */
.ink-attachment {
  appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  min-width: 0;
  max-width: 100%;
  height: 32px;
  padding: 0 12px 0 10px;
  border: 0;
  border-radius: var(--radius-full);
  background: color-mix(in srgb, var(--ink) 9%, transparent);
  color: var(--ink);
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-attachment:enabled:hover {
  background: color-mix(in srgb, var(--ink) 16%, transparent);
}
.ink-attachment:disabled {
  cursor: default;
}
.ink-attachment__lead {
  flex: none;
  display: grid;
  place-items: center;
  min-width: 16px;
}
.ink-attachment[data-tone="success"] .ink-attachment__lead {
  color: var(--success);
}
.ink-attachment[data-tone="danger"] .ink-attachment__lead {
  color: var(--danger);
}
.ink-attachment[data-tone="pending"] .ink-attachment__lead {
  color: var(--pending);
}
.ink-attachment[data-tone="merged"] .ink-attachment__lead {
  color: var(--merged);
}
.ink-attachment[data-tone="quiet"] .ink-attachment__lead {
  color: color-mix(in srgb, var(--ink) 72%, transparent);
}
.ink-attachment__label,
.ink-attachment__detail {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ink-attachment__label {
  max-width: 260px;
  font-weight: 500;
}
.ink-attachment__detail {
  color: color-mix(in srgb, var(--ink) 72%, transparent);
  font-size: 13px;
}
@media (prefers-reduced-motion: reduce) {
  .ink-attachment {
    transition: none;
  }
}
</style>
