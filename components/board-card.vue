<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Badge from "./badge.vue";
import StatusLine from "./status-line.vue";

const {
  agents = [],
  badge,
  doing,
  id,
  meta,
  needs,
  state = "idle",
  team,
  title,
} = defineProps<{
  agents?: Agent[];
  badge?: string;
  doing?: { agent?: Agent; text: string };
  id?: string;
  meta?: string;
  needs?: { note?: string; verb: string };
  state?: Agent.State;
  team?: string;
  title: string;
}>();
</script>

<template>
  <article :class="{ 'ink-card--needs': needs || state === 'needs' }" class="ink-card" tabindex="0">
    <span v-if="id" class="ink-label ink-card__id">{{ id }}</span>
    <p class="ink-card__title">{{ title }}</p>
    <div class="ink-card__foot">
      <span class="ink-card__team-name">{{ team }}</span>
      <Badge v-if="badge">{{ badge }}</Badge>
      <span v-if="meta" class="ink-card__meta">{{ meta }}</span>
      <span class="ink-card__team">
        <AgentAvatar v-for="agent in agents" :key="agent.name" v-bind="Agent.face(agent)" :size="16" />
      </span>
    </div>
    <StatusLine v-if="doing" :agent="doing.agent">{{ doing.text }}</StatusLine>
    <div v-if="needs" class="ink-card__needs">
      <span v-if="needs.note">{{ needs.note }}</span>
      <span class="ink-card__verb">{{ needs.verb }}</span>
    </div>
  </article>
</template>
