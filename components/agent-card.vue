<script lang="ts" setup>
import type { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import StatePill from "./state-pill.vue";

const {
  activity,
  color,
  eyes,
  facts = [],
  name,
  rank,
  shape,
  state = "idle",
  title,
  wear,
} = defineProps<{
  activity?: string;
  color?: Agent.Color;
  eyes?: Agent.Eyes;
  facts?: { label: string; value: string }[];
  name: string;
  rank?: Agent.Rank;
  shape?: Agent.Shape;
  state?: Agent.State;
  title?: string;
  wear?: string;
}>();
</script>

<template>
  <article :aria-label="name" class="ink-agent">
    <div class="ink-agent__top">
      <AgentAvatar
        :color="color"
        :eyes="eyes"
        :name="name"
        :rank="rank"
        :shape="shape"
        :size="56"
        :state="state"
        :wear="wear"
      />
      <div class="ink-agent__id">
        <h2 class="ink-agent__name">{{ name }}</h2>
        <div v-if="title" class="ink-agent__title">{{ title }}</div>
      </div>
    </div>
    <div class="ink-agent__now">
      <StatePill :state="state" />
      <p v-if="activity" class="ink-agent__activity">{{ activity }}</p>
    </div>
    <dl v-if="facts.length" class="ink-agent__facts">
      <div v-for="fact in facts" :key="fact.label" class="ink-agent__fact">
        <dt>{{ fact.label }}</dt>
        <dd>{{ fact.value }}</dd>
      </div>
    </dl>
    <div v-if="$slots.default" class="ink-agent__actions"><slot /></div>
  </article>
</template>

<style scoped>
.ink-agent {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: 320px;
  max-width: 100%;
  box-sizing: border-box;
  padding: var(--space-5);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
}
.ink-agent__top {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}
.ink-agent__id {
  flex: 1;
  min-width: 0;
}
.ink-agent__name {
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ink-agent__title {
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
}
.ink-agent__now {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}
.ink-agent__activity {
  margin: 0;
  color: var(--ink-secondary);
}
.ink-agent__facts {
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3) var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--line);
}
.ink-agent__fact :deep(dt) {
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-tertiary);
}
.ink-agent__fact :deep(dd) {
  margin: 2px 0 0;
  font-size: 14px;
  line-height: 20px;
}
.ink-agent__actions {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}
</style>
