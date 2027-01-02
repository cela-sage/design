<script lang="ts" setup>
import Icon from "./icon.vue";

const { label, mixed = false } = defineProps<{
  label: string;
  /** Only some of what it stands for is picked. A press then picks all of it. */
  mixed?: boolean;
}>();
const checked = defineModel<boolean>("checked", { default: false });
</script>

<template>
  <button
    :aria-checked="mixed ? 'mixed' : checked"
    :aria-label="label"
    class="ink-checkbox"
    role="checkbox"
    type="button"
    @click="checked = mixed || !checked"
  >
    <span v-if="mixed" class="ink-checkbox__dash" />
    <Icon v-else-if="checked" name="check" :size="12" />
  </button>
</template>

<style scoped>
.ink-checkbox {
  appearance: none;
  box-sizing: border-box;
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-xs);
  background: var(--surface-raised);
  color: var(--ink);
  cursor: pointer;
}
.ink-checkbox__dash {
  width: 8px;
  height: 2px;
  border-radius: var(--radius-full);
  background: currentColor;
}
.ink-checkbox:is([aria-checked="true"], [aria-checked="mixed"]) {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--canvas);
}
.ink-checkbox:disabled {
  border-color: var(--line);
  background: transparent;
  color: var(--ink-disabled);
  cursor: not-allowed;
}
</style>
