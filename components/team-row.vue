<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Icon from "./icon.vue";

const {
  current = false,
  lead,
  name,
  note,
} = defineProps<{
  current?: boolean;
  lead?: Agent;
  name: string;
  note?: string;
}>();

const emit = defineEmits<{
  note: [];
  open: [];
}>();
</script>

<template>
  <div class="ink-team">
    <button :aria-current="current ? 'true' : undefined" class="ink-team__row" type="button" @click="emit('open')">
      <span aria-hidden="true" class="ink-team__hash">#</span>
      <span class="ink-team__name">{{ name }}</span>
      <AgentAvatar v-if="lead" v-bind="Agent.face(lead)" :rank="lead.rank ?? 'lead'" :size="16" />
    </button>
    <button v-if="note" class="ink-team__note" type="button" @click="emit('note')">
      <span>{{ note }}</span>
      <Icon :size="14" name="chevronRight" />
    </button>
  </div>
</template>

<style scoped>
.ink-team {
  display: flex;
  flex-direction: column;
  gap: 1px;
  width: 100%;
}
.ink-team__row,
.ink-team__note {
  appearance: none;
  -webkit-appearance: none;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  height: 30px;
  box-sizing: border-box;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--ink-secondary);
  font: inherit;
  font-size: 13.5px;
  line-height: 18px;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--duration-quick) var(--ease-out),
    color var(--duration-quick) var(--ease-out);
}
.ink-team__row:hover,
.ink-team__note:hover,
.ink-team__row[aria-current="true"] {
  background: var(--surface-raised);
  color: var(--ink);
}
.ink-team__row:focus-visible,
.ink-team__note:focus-visible {
  outline-offset: -2px;
}
.ink-team__hash {
  flex: none;
  width: 14px;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--ink-tertiary);
}
.ink-team__name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ink-team__note {
  padding-left: 30px;
  color: var(--ink);
}
.ink-team__note :deep(span) {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ink-team__note :deep(.ink-icon) {
  color: var(--ink-tertiary);
}
</style>
