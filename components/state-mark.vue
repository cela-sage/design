<script lang="ts" setup>
import { computed } from "vue";

import { Agent } from "../utils/agent";

import Icon from "./icon.vue";

const {
  color,
  label,
  seen = false,
  state = "idle",
} = defineProps<{
  color?: Agent.Color;
  label?: string;
  seen?: boolean;
  state?: Agent.Mark;
}>();

const agent = computed(() => Agent.hue(color));
const word = computed(() => label ?? (state === "unread" ? "Unread" : Agent.LABEL[state]));
</script>

<template>
  <span
    :aria-label="state === 'idle' ? undefined : word"
    :class="[`ink-mark--${state}`, { 'ink-mark--seen': seen }]"
    class="ink-mark"
    :role="state === 'idle' ? undefined : 'img'"
    :style="agent ? { '--ink-agent': agent } : undefined"
  >
    <Icon v-if="state === 'done'" :size="11" name="check" />
    <Icon v-else-if="state === 'error'" :size="11" name="x" />
    <span v-else-if="state !== 'idle'" aria-hidden="true" class="ink-mark__dot" />
  </span>
</template>
