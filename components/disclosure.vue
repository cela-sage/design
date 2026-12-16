<script lang="ts" setup>
import { useId } from "vue";

import Badge from "./badge.vue";
import Icon from "./icon.vue";

const { count, label } = defineProps<{ count?: number; label: string }>();
const open = defineModel<boolean>("open", { default: true });
const id = useId();
</script>

<template>
  <div class="ink-disclosure">
    <div class="ink-disclosure__bar">
      <button
        :aria-controls="id"
        :aria-expanded="open"
        class="ink-disclosure__head"
        type="button"
        @click="open = !open"
      >
        <Icon class="ink-disclosure__chevron" name="chevronRight" :size="12" />
        <span class="ink-disclosure__label">{{ label }}</span>
        <Badge v-if="count !== undefined">{{ count }}</Badge>
      </button>
      <slot name="end" />
    </div>
    <div v-show="open" :id="id"><slot /></div>
  </div>
</template>

<style scoped>
.ink-disclosure__bar {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 30px;
  padding-right: var(--space-2);
  border-radius: var(--radius-md);
  color: var(--ink-secondary);
  transition:
    background-color var(--duration-quick) var(--ease-out),
    color var(--duration-quick) var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .ink-disclosure__bar:hover {
    background: var(--surface-raised);
    color: var(--ink);
  }
}
.ink-disclosure__head {
  appearance: none;
  display: flex;
  flex: 1;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
  min-height: 30px;
  box-sizing: border-box;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.ink-disclosure__chevron {
  flex: none;
  transition: transform var(--duration-quick) var(--ease-out);
}
.ink-disclosure__head[aria-expanded="true"] .ink-disclosure__chevron {
  transform: rotate(90deg);
}
.ink-disclosure__label {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  line-height: 18px;
}
</style>
