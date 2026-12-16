<script lang="ts" setup>
import Icon from "./icon.vue";

const { text } = defineProps<{ text: string }>();
</script>

<template>
  <p class="ink-error-line" role="alert">
    <Icon :size="14" name="x" />
    <span>{{ text }}</span>
  </p>
</template>

<style scoped>
.ink-error-line {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: var(--ink-secondary);
}
.ink-error-line :deep(.ink-icon) {
  flex: none;
  margin-top: 2px;
  color: var(--danger);
}
.ink-ask .ink-error-line,
.ink-question .ink-error-line,
.ink-composer-field .ink-error-line {
  margin-top: var(--space-3);
}
</style>
