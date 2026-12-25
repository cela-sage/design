<script lang="ts" setup>
import type { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";

const {
  activity,
  color,
  current = false,
  eyes,
  name,
  rank,
  shape,
  state,
  title,
  waiting,
  wear,
} = defineProps<{
  activity?: string;
  color?: Agent.Color;
  current?: boolean;
  eyes?: Agent.Eyes;
  name: string;
  rank?: Agent.Rank;
  shape?: Agent.Shape;
  state?: Agent.State;
  title?: string;
  waiting?: number;
  wear?: string;
}>();
</script>

<template>
  <button :aria-current="current ? 'true' : undefined" class="ink-row" type="button">
    <AgentAvatar
      :color="color"
      :eyes="eyes"
      :name="name"
      :rank="rank"
      :shape="shape"
      :size="32"
      :state="state"
      :wear="wear"
    />
    <span class="ink-row__text">
      <span class="ink-row__name">
        {{ name }}
        <span v-if="title" class="ink-row__title">{{ title }}</span>
      </span>
      <span v-if="activity" class="ink-row__activity">{{ activity }}</span>
    </span>
    <span v-if="waiting" :aria-label="`${waiting} waiting on you`" class="ink-row__badge">{{ waiting }}</span>
  </button>
</template>
