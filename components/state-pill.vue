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
    <span v-else aria-hidden="true" :class="{ 'ink-live': state === 'working' }" class="ink-pill__dot" />
    <slot>{{ Agent.LABEL[state] }}</slot>
  </span>
</template>

<style scoped>
.ink-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 20px;
  padding: 0 8px;
  box-sizing: border-box;
  border: 0;
  border-radius: var(--radius-xs);
  background: var(--ink-fill, var(--surface-raised));
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--ink-secondary);
}
.ink-pill__dot {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  flex: none;
}
.ink-pill__dot:not(.ink-live) {
  background: currentColor;
}
.ink-pill--working,
.ink-pill--thinking {
  color: var(--ink);
}
.ink-pill--working .ink-pill__dot,
.ink-pill--thinking .ink-pill__dot {
  --ink-live: var(--ink-agent, var(--ink));
}
.ink-pill--thinking .ink-pill__dot {
  background: var(--ink-live);
  animation: ink-breathe-dot 2s var(--ease-in-out) infinite;
}
.ink-pill--tinted {
  background: color-mix(in srgb, var(--ink-agent) var(--ink-tint), var(--ink-fill, var(--surface-raised)));
}
.ink-pill--needs {
  background: var(--invert);
  color: var(--on-invert);
}
.ink-pill--blocked .ink-pill__dot {
  background: transparent;
  box-shadow: inset 0 0 0 1.25px var(--caution);
}
.ink-pill--done {
  color: var(--ink-tertiary);
}
.ink-pill--done :deep(.ink-icon) {
  color: var(--success);
}
.ink-pill--done.ink-pill--seen :deep(.ink-icon) {
  color: currentColor;
}
.ink-pill--error {
  color: var(--danger);
}
.ink-pill--idle .ink-pill__dot {
  opacity: 0.5;
}
@media (prefers-reduced-motion: reduce) {
  .ink-pill__dot {
    animation: none !important;
  }
}
</style>
