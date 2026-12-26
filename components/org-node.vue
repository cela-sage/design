<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Badge from "./badge.vue";

export interface OrgAgent extends Agent {
  activity?: string;
  waiting?: number;
}

const { agent, current, rank, size, tag } = defineProps<{
  agent: OrgAgent;
  current?: string;
  rank: Agent.Rank;
  size: number;
  tag?: string;
}>();

const emit = defineEmits<{ select: [name: string] }>();
</script>

<template>
  <button
    :aria-current="current === agent.name ? 'true' : undefined"
    :class="`ink-org__node--${rank}`"
    class="ink-org__node"
    type="button"
    @click="emit('select', agent.name)"
  >
    <AgentAvatar v-bind="Agent.face(agent)" :rank="agent.rank ?? rank" :size="size" />
    <span class="ink-org__text">
      <span class="ink-org__name">
        {{ agent.name }}
        <span v-if="tag" class="ink-org__tag">{{ tag }}</span>
      </span>
      <span v-if="agent.activity" class="ink-org__activity">{{ agent.activity }}</span>
    </span>
    <Badge v-if="agent.waiting" :aria-label="`${agent.waiting} waiting on you`" class="ink-row__badge" needs>
      {{ agent.waiting }}
    </Badge>
  </button>
</template>
