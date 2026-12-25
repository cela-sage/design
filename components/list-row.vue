<script lang="ts" setup>
const { current = false } = defineProps<{ current?: boolean }>();
</script>

<template>
  <button :aria-current="current ? 'true' : undefined" class="ink-listrow" type="button"><slot /></button>
</template>

<style scoped>
.ink-listrow {
  appearance: none;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  min-height: 30px;
  box-sizing: border-box;
  padding: 5px var(--space-2);
  border: 0;
  border-radius: var(--radius-lg);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-listrow[aria-current="true"] {
  background: var(--surface-raised);
}
@media (hover: hover) and (pointer: fine) {
  .ink-listrow:hover {
    background: var(--surface-raised);
  }
}
</style>
