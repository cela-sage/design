<script lang="ts" setup>
import Button from "./button.vue";

const {
  approveLabel = "Approve",
  busy = false,
  editLabel = "Edit",
  label = "Decision",
  meta,
  rejectLabel = "Reject",
  title,
} = defineProps<{
  approveLabel?: string;
  busy?: boolean;
  editLabel?: string;
  label?: string;
  meta?: string;
  rejectLabel?: string;
  title: string;
}>();

const emit = defineEmits<{ approve: []; edit: []; reject: [] }>();
</script>

<template>
  <div :aria-label="label" class="ink-approve" role="toolbar">
    <div class="ink-approve__text">
      <div class="ink-approve__title">{{ title }}</div>
      <div v-if="meta" class="ink-approve__meta">{{ meta }}</div>
    </div>
    <div class="ink-approve__actions">
      <Button :disabled="busy" kbd="R" variant="ghost" @click="emit('reject')">{{ rejectLabel }}</Button>
      <Button :disabled="busy" kbd="E" variant="secondary" @click="emit('edit')">{{ editLabel }}</Button>
      <Button :disabled="busy" kbd="↵" variant="primary" @click="emit('approve')">{{ approveLabel }}</Button>
    </div>
  </div>
</template>

<style scoped>
.ink-approve {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-4);
  width: 100%;
  max-width: var(--column-width);
  box-sizing: border-box;
  padding: var(--space-3) var(--space-3) var(--space-3) var(--space-5);
  background: var(--surface-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-float);
}
.ink-approve__text {
  flex: 1 1 180px;
  min-width: 0;
}
.ink-approve__title {
  font-weight: 500;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.ink-approve__meta {
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
}
.ink-approve__actions {
  display: flex;
  gap: var(--space-2);
  flex: none;
  margin-left: auto;
}
</style>
