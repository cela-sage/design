<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";

const {
  agent,
  quiet = false,
  time,
} = defineProps<{
  agent?: Agent;
  quiet?: boolean;
  time?: string;
}>();
</script>

<template>
  <div :class="{ 'ink-status--quiet': quiet }" class="ink-status" role="status">
    <span class="ink-status__face">
      <AgentAvatar
        v-if="agent"
        v-bind="Agent.face(agent)"
        :animated="!quiet"
        :mono="quiet"
        :size="18"
        :state="agent.state ?? 'working'"
      />
      <span v-else aria-hidden="true" class="ink-status__dot" />
    </span>
    <span class="ink-status__text"><slot /></span>
    <span v-if="time" class="ink-status__time">{{ time }}</span>
  </div>
</template>
