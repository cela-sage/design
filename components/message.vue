<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";

import type { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Button from "./button.vue";
import PersonAvatar from "./person-avatar.vue";

const {
  clamp = false,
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
  clamp?: boolean;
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

const open = defineModel<boolean>("open", { default: false });
const body = useTemplateRef<HTMLElement>("body");
const isLong = ref(false);

// Measured only while folded, since an open body no longer overflows and would take its own button away.
const measure = (): void => {
  if (!clamp || open.value || !body.value) return;
  isLong.value = body.value.scrollHeight > body.value.clientHeight + 1;
};

const watching = new ResizeObserver(measure);

onMounted(() => {
  measure();
  if (!body.value) return;
  watching.observe(body.value);
  for (const child of body.value.children) watching.observe(child);
});

onBeforeUnmount(() => watching.disconnect());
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
      <div ref="body" :class="{ 'ink-msg__body--folded': clamp && !open }" class="ink-msg__body"><slot /></div>
      <Button v-if="clamp && (isLong || open)" class="ink-msg__more" size="sm" variant="ghost" @click="open = !open">
        {{ open ? "Show less" : "Show more" }}
      </Button>
      <div v-if="$slots.foot" class="ink-msg__foot"><slot name="foot" /></div>
    </div>
  </div>
</template>
