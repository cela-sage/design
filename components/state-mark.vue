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
    <span
      v-else-if="state !== 'idle'"
      aria-hidden="true"
      :class="{ 'ink-live': state === 'working' }"
      class="ink-mark__dot"
    >
      <span v-if="state === 'working'" class="ink-live__ring" />
    </span>
  </span>
</template>

<style scoped>
/* The pill's mark without its word, in a fixed 12px column so marks line up down a list. */
.ink-mark {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 12px;
  height: 12px;
  color: var(--ink-tertiary);
}
.ink-mark__dot {
  width: 7px;
  height: 7px;
  box-sizing: border-box;
  border-radius: var(--radius-full);
}
.ink-mark__dot:not(.ink-live) {
  background: currentColor;
}
.ink-mark--working,
.ink-mark--thinking,
.ink-mark--unread {
  color: var(--ink-agent, var(--ink));
}
.ink-mark--working .ink-mark__dot {
  --ink-live: var(--ink-agent, var(--ink));
  --ink-live-size: 7;
}
.ink-mark--thinking .ink-mark__dot {
  animation: ink-breathe-dot 2s var(--ease-in-out) infinite;
}
.ink-mark--needs .ink-mark__dot {
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--invert);
  background: radial-gradient(circle closest-side, var(--invert) 1.6px, transparent 2.2px);
}
.ink-mark--error {
  color: var(--danger);
}
.ink-mark--blocked .ink-mark__dot {
  background: transparent;
  box-shadow: inset 0 0 0 1.5px var(--caution);
}
.ink-mark--done {
  color: var(--success);
}
.ink-mark--done.ink-mark--seen {
  color: var(--ink-tertiary);
}
@media (prefers-reduced-motion: reduce) {
  .ink-mark__dot {
    animation: none !important;
  }
}
</style>
