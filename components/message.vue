<script lang="ts" setup>
import type { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import PersonAvatar from "./person-avatar.vue";

const {
  color,
  eyes,
  from = "agent",
  name,
  rank,
  shape,
  state = "idle",
  time,
} = defineProps<{
  color?: Agent.Color;
  eyes?: Agent.Eyes;
  from?: "agent" | "event" | "person";
  name?: string;
  rank?: Agent.Rank;
  shape?: Agent.Shape;
  state?: Agent.State;
  time?: string;
}>();
</script>

<template>
  <div v-if="from === 'event'" class="ink-event" role="status"><slot /></div>
  <div v-else :class="{ 'ink-msg--person': from === 'person' }" class="ink-msg">
    <PersonAvatar v-if="from === 'person'" :name="name" />
    <AgentAvatar
      v-else
      :color="color"
      :eyes="eyes"
      :name="name"
      :rank="rank"
      :shape="shape"
      :size="32"
      :state="state"
    />
    <div class="ink-msg__main">
      <div class="ink-msg__head">
        <span class="ink-msg__name">{{ name }}</span>
        <span v-if="time" class="ink-msg__time">{{ time }}</span>
      </div>
      <div class="ink-msg__body"><slot /></div>
    </div>
  </div>
</template>
