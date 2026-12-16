<script lang="ts" setup>
import Icon from "./icon.vue";

const { label } = defineProps<{ label: string }>();
const checked = defineModel<boolean>("checked", { default: false });
</script>

<template>
  <button
    :aria-checked="checked"
    :aria-label="label"
    class="ink-checkbox"
    role="checkbox"
    type="button"
    @click="checked = !checked"
  >
    <Icon v-if="checked" name="check" :size="12" />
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
.ink-checkbox[aria-checked="true"] {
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
