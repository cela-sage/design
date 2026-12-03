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
