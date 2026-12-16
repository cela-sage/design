<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";

const {
  agents = [],
  kicker,
  max = 5,
  meta,
  title,
} = defineProps<{
  agents?: Agent[];
  kicker?: string;
  max?: number;
  meta?: string;
  title: string;
}>();
</script>

<template>
  <header class="ink-channel">
    <div class="ink-channel__main">
      <div v-if="kicker" class="ink-label">{{ kicker }}</div>
      <h1 class="ink-channel__title">{{ title }}</h1>
      <div v-if="meta" class="ink-channel__meta">{{ meta }}</div>
    </div>
    <div
      v-if="agents.length"
      :aria-label="`${agents.length} ${agents.length === 1 ? 'agent' : 'agents'}`"
      class="ink-channel__agents"
      role="group"
    >
      <AgentAvatar v-for="agent in agents.slice(0, max)" :key="agent.name" v-bind="Agent.face(agent)" :size="24" />
      <span v-if="agents.length > max" class="ink-channel__more">+{{ agents.length - max }}</span>
    </div>
    <div v-if="$slots.default" class="ink-channel__actions"><slot /></div>
  </header>
</template>

<style scoped>
.ink-channel {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  width: 100%;
  box-sizing: border-box;
  padding: var(--space-3) var(--space-4);
  background: var(--canvas);
  border-bottom: 1px solid var(--line);
}
.ink-channel__main {
  flex: 1;
  min-width: 0;
}
.ink-channel__title {
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ink-channel__meta {
  font-size: 13px;
  line-height: 18px;
  color: var(--ink-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ink-channel__agents {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.ink-channel__more {
  margin-left: 4px;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
}
.ink-channel__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex: none;
}
</style>
