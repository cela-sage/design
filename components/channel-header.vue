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
