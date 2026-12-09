<script lang="ts" setup>
import { computed } from "vue";

import { Agent } from "../utils/agent";

import Icon from "./icon.vue";

const {
  color,
  seen = false,
  state = "idle",
} = defineProps<{
  color?: Agent.Color;
  seen?: boolean;
  state?: Agent.State;
}>();

const agent = computed(() => Agent.hue(color));
</script>

<template>
  <span
    :class="[`ink-pill--${state}`, { 'ink-pill--tinted': Agent.isLive(state) && agent, 'ink-pill--seen': seen }]"
    class="ink-pill"
    :style="agent ? { '--ink-agent': agent } : undefined"
  >
    <Icon v-if="state === 'done'" :size="12" name="check" />
    <Icon v-else-if="state === 'error'" :size="12" name="x" />
    <span v-else aria-hidden="true" class="ink-pill__dot" />
    <slot>{{ Agent.LABEL[state] }}</slot>
  </span>
</template>
