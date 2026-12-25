<script lang="ts" setup>
import { computed } from "vue";

import Tooltip from "./tooltip.vue";

export interface ReactionItem {
  code?: string;
  count?: number;
  emoji: string;
  gone?: boolean;
  names: string;
  own?: boolean;
}

const {
  code,
  count = 1,
  emoji,
  gone = false,
  locked = false,
  names,
  own = false,
} = defineProps<ReactionItem & { locked?: boolean }>();
const emit = defineEmits<{ toggle: [] }>();

const name = computed(() => (code ? `:${code}:` : emoji));
const press = computed(() => {
  if (locked) return "";
  return own ? ", click to remove yours" : ", click to add yours";
});
const tip = computed(() => `${names} reacted${code ? ` with ${name.value}` : ""}${own ? press.value : ""}`);
</script>

<template>
  <Tooltip :label="tip">
    <button
      :aria-label="`${name} ${count}: ${names} reacted${press}`"
      :aria-pressed="own"
      :data-gone="gone"
      :disabled="locked"
      class="ink-reaction"
      type="button"
      @click="emit('toggle')"
    >
      {{ emoji }}
      <span v-if="count > 1" class="ink-reaction__count">{{ count }}</span>
    </button>
  </Tooltip>
</template>

<style scoped>
.ink-reaction {
  appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--ink-fill, var(--surface-raised));
  color: var(--ink);
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-reaction:hover:not(:disabled) {
  background: var(--line);
}
.ink-reaction:disabled {
  cursor: not-allowed;
}
.ink-reaction[aria-pressed="true"] {
  box-shadow: inset 0 0 0 1px var(--line-strong);
}
.ink-reaction[data-gone="true"] {
  opacity: 0.6;
}
.ink-reaction__count {
  color: var(--ink-secondary);
  font-size: 13px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
</style>
