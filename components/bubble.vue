<script lang="ts" setup>
import { computed } from "vue";

import { Agent } from "../utils/agent";

import Reaction, { type ReactionItem } from "./reaction.vue";

const {
  above = false,
  arriving = false,
  below = false,
  color,
  marked = false,
  reactions = [],
  side = "theirs",
  wide = false,
} = defineProps<{
  above?: boolean;
  arriving?: boolean;
  below?: boolean;
  color?: Agent.Color;
  marked?: boolean;
  reactions?: ReactionItem[];
  side?: "mine" | "theirs";
  wide?: boolean;
}>();
const emit = defineEmits<{ react: [emoji: string] }>();
defineSlots<{ aside?: () => unknown; attached?: () => unknown; default?: () => unknown }>();

const who = computed(() => Agent.hue(color));
</script>

<template>
  <div
    :data-above="above"
    :data-arriving="arriving"
    :data-below="below"
    :data-holding="!!$slots.attached"
    :data-marked="marked"
    :data-reacted="!!reactions.length"
    :data-side="side"
    :data-wide="wide"
    :style="who ? { '--ink-who': who } : undefined"
    class="ink-bubble"
  >
    <slot />
    <div v-if="$slots.attached" class="ink-bubble__attached"><slot name="attached" /></div>
    <TransitionGroup class="ink-bubble__reactions" name="ink-bubble-reaction" tag="span">
      <span v-for="one in reactions" :key="one.emoji" class="ink-bubble__reaction">
        <Reaction v-bind="one" :locked="side === 'mine'" @toggle="emit('react', one.emoji)" />
      </span>
    </TransitionGroup>
    <span v-if="$slots.aside" class="ink-bubble__aside"><slot name="aside" /></span>
  </div>
</template>

<style scoped>
/* What the aside holds stands beside the bubble, so the words leave it that room at any width. */
.ink-bubble {
  --ink-beside: 156px;
  --ink-fill: var(--surface);
  position: relative;
  align-self: flex-start;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: fit-content;
  min-width: 0;
  max-width: min(560px, 100% - var(--ink-beside));
  padding: 9px var(--space-4);
  border-radius: var(--radius-xl);
  background: color-mix(in oklab, var(--ink-who, var(--surface-raised)) 20%, var(--surface-raised));
  color: var(--ink);
  font-size: 16px;
  line-height: 24px;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}
.ink-bubble[data-side="mine"] {
  align-self: flex-end;
  background: color-mix(in srgb, var(--ink) 20%, var(--surface-raised));
}
/* A message grows out of the corner nearest to who says it, in its own place, and never travels there. */
.ink-bubble[data-arriving="true"] {
  transform-origin: 0 100%;
  animation: ink-bubble-sprout var(--duration-arrive) var(--ease-out) both;
}
.ink-bubble[data-arriving="true"][data-side="mine"] {
  transform-origin: 100% 100%;
}
@keyframes ink-bubble-sprout {
  from {
    scale: 0;
  }
}
.ink-bubble[data-wide="true"] {
  max-width: min(680px, 100% - var(--ink-beside));
}
.ink-bubble[data-holding="true"] {
  width: 440px;
}
.ink-bubble[data-holding="true"][data-wide="true"] {
  width: fit-content;
  min-width: min(440px, 100% - var(--ink-beside));
}
.ink-bubble[data-side="theirs"][data-above="true"] {
  border-top-left-radius: var(--radius-sm);
}
.ink-bubble[data-side="theirs"][data-below="true"] {
  border-bottom-left-radius: var(--radius-sm);
}
.ink-bubble[data-side="mine"][data-above="true"] {
  border-top-right-radius: var(--radius-sm);
}
.ink-bubble[data-side="mine"][data-below="true"] {
  border-bottom-right-radius: var(--radius-sm);
}
.ink-bubble[data-marked="true"] {
  box-shadow: 0 0 0 2px var(--line-strong);
}
.ink-bubble__attached {
  margin: var(--space-2) calc(-1 * var(--space-2)) -1px;
}
.ink-bubble__attached:first-child {
  margin-top: -1px;
}
/* The reactions sit on the corner away from the bubble's own side, over the edge of the bubble above. */
.ink-bubble[data-reacted="true"] {
  margin-top: 18px;
}
.ink-bubble__reactions {
  --ink-fill: var(--surface-raised);
  position: absolute;
  top: -22px;
  right: -12px;
  z-index: 1;
  display: flex;
  gap: var(--space-1);
}
.ink-bubble__reactions:empty {
  display: none;
}
.ink-bubble[data-side="mine"] .ink-bubble__reactions {
  right: auto;
  left: -12px;
}
.ink-bubble__reaction {
  display: inline-flex;
  padding: 2px;
  border-radius: var(--radius-full);
  background: var(--surface);
  transform-origin: 50% 100%;
}
.ink-bubble-reaction-enter-active {
  transition: scale var(--duration-arrive) var(--ease-out);
}
.ink-bubble-reaction-enter-from {
  scale: 0;
}
.ink-bubble-reaction-leave-active {
  position: absolute;
  transition:
    opacity var(--duration-quick) var(--ease-out),
    scale var(--duration-quick) var(--ease-out);
}
.ink-bubble-reaction-leave-to {
  opacity: 0;
  scale: 0.5;
}
.ink-bubble__aside {
  position: absolute;
  top: var(--space-1);
  left: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  width: max-content;
  max-width: max(var(--ink-beside), 100cqi - 100% - 40px);
  padding-left: var(--space-2);
  white-space: nowrap;
  opacity: 0;
  transition: opacity var(--duration-instant) var(--ease-out);
}
.ink-bubble[data-side="mine"] .ink-bubble__aside {
  right: 100%;
  left: auto;
  justify-content: flex-end;
  padding-right: var(--space-2);
  padding-left: 0;
}
.ink-bubble:is(:hover, :focus-within) > .ink-bubble__aside,
.ink-bubble__aside:has([aria-expanded="true"]) {
  opacity: 1;
}
@container (max-width: 576px) {
  .ink-bubble {
    --ink-beside: 72px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ink-bubble[data-arriving="true"] {
    animation: none;
  }
  .ink-bubble-reaction-enter-active,
  .ink-bubble-reaction-leave-active,
  .ink-bubble__aside {
    transition: none;
  }
}
</style>
