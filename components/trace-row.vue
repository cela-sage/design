<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Icon from "./icon.vue";

const { agent, lead, replies, summary, time } = defineProps<{
  agent?: Agent;
  lead?: string;
  replies?: string;
  summary: string;
  time?: string;
}>();
</script>

<template>
  <span class="ink-trace__face">
    <AgentAvatar v-if="agent" v-bind="Agent.face(agent)" :animated="false" :size="16" state="idle" />
    <span v-else aria-hidden="true" class="ink-status__dot" />
  </span>
  <span v-if="lead" class="ink-trace__lead">{{ lead }}</span>
  <span class="ink-trace__summary">{{ summary }}</span>
  <span v-if="replies" class="ink-trace__replies">{{ replies }}</span>
  <span v-if="time" class="ink-trace__time">{{ time }}</span>
  <span class="ink-trace__chev"><Icon :size="14" name="chevronRight" /></span>
</template>
