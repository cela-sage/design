<script lang="ts" setup>
import type { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import PersonAvatar from "./person-avatar.vue";

const {
  color,
  eyes,
  follow = false,
  from = "agent",
  name,
  rank,
  shape,
  state = "idle",
  time,
} = defineProps<{
  color?: Agent.Color;
  eyes?: Agent.Eyes;
  follow?: boolean;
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
  <div v-else :class="{ 'ink-msg--follow': follow, 'ink-msg--person': from === 'person' }" class="ink-msg">
    <span v-if="follow" class="ink-msg__gutter">
      <span v-if="time" class="ink-msg__time">{{ time }}</span>
    </span>
    <slot v-else name="face">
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
    </slot>
    <div class="ink-msg__main">
      <div v-if="!follow" class="ink-msg__head">
        <span class="ink-msg__name">{{ name }}</span>
        <span v-if="time" class="ink-msg__time">{{ time }}</span>
      </div>
      <div class="ink-msg__body"><slot /></div>
      <div v-if="$slots.foot" class="ink-msg__foot"><slot name="foot" /></div>
    </div>
  </div>
</template>
