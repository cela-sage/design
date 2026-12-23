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
  space,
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
  /** The key it travels under in a `Space` move, which its title and its faces extend. */
  space?: string;
  state?: Agent.State;
  team?: string;
  title: string;
}>();
</script>

<template>
  <article :class="{ 'ink-card--needs': needs || state === 'needs' }" class="ink-card" :data-space="space" tabindex="0">
    <span v-if="id" class="ink-label ink-card__id">{{ id }}</span>
    <p class="ink-card__title">
      <span :data-space="space && `${space}:title`" data-space-move="carry">{{ title }}</span>
    </p>
    <div class="ink-card__foot">
      <span class="ink-card__team-name">{{ team }}</span>
      <Badge v-if="badge">{{ badge }}</Badge>
      <span v-if="meta" class="ink-card__meta">{{ meta }}</span>
      <span class="ink-card__team">
        <AgentAvatar
          v-for="agent in agents"
          :key="agent.name"
          v-bind="Agent.face(agent)"
          :data-space="space && `${space}:${agent.name}`"
          :size="16"
          data-space-move="carry"
        />
      </span>
    </div>
    <StatusLine v-if="doing" :agent="doing.agent">{{ doing.text }}</StatusLine>
    <div v-if="needs" class="ink-card__needs">
      <span v-if="needs.note">{{ needs.note }}</span>
      <span class="ink-card__verb">{{ needs.verb }}</span>
    </div>
  </article>
</template>

<style scoped>
.ink-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: 264px;
  box-sizing: border-box;
  padding: var(--space-3);
  background: var(--surface-raised);
  --ink-fill: var(--surface);
  border: 0;
  border-radius: 16px;
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-card:hover {
  background: var(--line);
}
.ink-card__needs {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  font-size: 12.5px;
  line-height: 16px;
  color: var(--ink-secondary);
}
.ink-card__verb {
  display: inline-flex;
  align-items: center;
  height: var(--control-sm);
  padding: 0 var(--space-3);
  border-radius: var(--radius-full);
  background: var(--surface);
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 500;
}
.ink-card :deep(.ink-status) {
  font-size: 12.5px;
  line-height: 16px;
  gap: var(--space-2);
}
.ink-card :deep(.ink-status__face) {
  width: 16px;
}
.ink-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}
.ink-card__team-name {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  line-height: 16px;
  color: var(--ink-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ink-card__id {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ink-card__title {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
}
.ink-card__foot {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.ink-card__team {
  display: flex;
  gap: 4px;
}
.ink-card__meta {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
  font-variant-numeric: tabular-nums;
}
</style>
