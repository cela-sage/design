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
}>();
</script>

<template>
  <article :aria-label="name" class="ink-agent">
    <div class="ink-agent__top">
      <AgentAvatar :color="color" :eyes="eyes" :name="name" :rank="rank" :shape="shape" :size="56" :state="state" />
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
