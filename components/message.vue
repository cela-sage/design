<script lang="ts" setup>
import type { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import PersonAvatar from "./person-avatar.vue";

const {
  color,
  eyes,
  follow = false,
  from = "agent",
  name,
  rank,
  shape,
  state = "idle",
  time,
  wear,
} = defineProps<{
  color?: Agent.Color;
  eyes?: Agent.Eyes;
  follow?: boolean;
  from?: "agent" | "event" | "person";
  name?: string;
  rank?: Agent.Rank;
  shape?: Agent.Shape;
  state?: Agent.State;
  time?: string;
  wear?: string;
}>();
</script>

<template>
  <div v-if="from === 'event'" class="ink-event" role="status"><slot /></div>
  <div v-else :class="{ 'ink-msg--follow': follow, 'ink-msg--person': from === 'person' }" class="ink-msg">
    <span v-if="follow" class="ink-msg__gutter">
      <span v-if="time" class="ink-msg__time">{{ time }}</span>
    </span>
    <slot v-else name="face">
      <PersonAvatar v-if="from === 'person'" :name="name" />
      <AgentAvatar
        v-else
        :color="color"
        :eyes="eyes"
        :name="name"
        :rank="rank"
        :shape="shape"
        :size="32"
        :state="state"
        :wear="wear"
      />
    </slot>
    <div class="ink-msg__main">
      <div v-if="!follow" class="ink-msg__head">
        <span class="ink-msg__name">{{ name }}</span>
        <span v-if="time" class="ink-msg__time">{{ time }}</span>
      </div>
      <div class="ink-msg__body"><slot /></div>
      <div v-if="$slots.foot" class="ink-msg__foot"><slot name="foot" /></div>
    </div>
  </div>
</template>

<style scoped>
.ink-msg {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-2) 0;
}
.ink-msg__main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.ink-msg__head {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
}
.ink-msg__name {
  font-weight: 500;
}
.ink-msg__time {
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
  font-variant-numeric: tabular-nums;
}
.ink-msg__body {
  color: var(--ink);
  margin-top: 2px;
}
.ink-msg__foot {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin-top: var(--space-1);
}
.ink-msg__gutter {
  flex: none;
  width: var(--ink-msg-face, 32px);
  display: flex;
  justify-content: center;
  padding-top: 2px;
}
.ink-msg--follow {
  padding: 0;
}
.ink-msg--follow .ink-msg__time {
  white-space: nowrap;
  opacity: 0;
  transition: opacity var(--duration-quick) var(--ease-out);
}
.ink-msg--follow:hover .ink-msg__time {
  opacity: 1;
}
.ink-msg__body :deep(p) {
  margin: 0 0 var(--space-2);
}
.ink-msg__body :deep(p:last-child) {
  margin-bottom: 0;
}
.ink-msg__body :deep(code) {
  font-family: var(--font-mono);
  font-size: 13px;
  background: var(--surface-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius-xs);
  padding: 0 4px;
}
.ink-event {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) 0;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
}
.ink-event::before,
.ink-event::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--line);
}
</style>
