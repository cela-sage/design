<script lang="ts" setup>
import { Agent } from "../utils/agent";

import Icon from "./icon.vue";

export interface TimelineItem {
  agent?: string;
  detail?: string;
  state?: Agent.State;
  time?: string;
  title: string;
}

const { items } = defineProps<{
  items: TimelineItem[];
}>();
</script>

<template>
  <ol class="ink-timeline">
    <li
      v-for="(item, index) in items"
      :key="index"
      :class="`ink-timeline__item--${item.state ?? 'done'}`"
      class="ink-timeline__item"
    >
      <span class="ink-timeline__time">{{ item.time }}</span>
      <span aria-hidden="true" class="ink-timeline__mark">
        <Icon v-if="(item.state ?? 'done') === 'done'" :size="12" name="check" />
        <Icon v-else-if="item.state === 'error'" :size="12" name="x" />
      </span>
      <div class="ink-timeline__main">
        <div class="ink-timeline__title">
          <span v-if="item.agent" class="ink-timeline__agent">{{ item.agent }}</span>
          {{ item.title }}
          <span class="ink-sr">({{ Agent.LABEL[item.state ?? "done"] }})</span>
        </div>
        <div v-if="item.detail" class="ink-timeline__detail">{{ item.detail }}</div>
      </div>
    </li>
  </ol>
</template>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .ink-timeline__mark::before,
  .ink-timeline__mark::after {
    animation: none !important;
  }
}
.ink-timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  max-width: var(--column-width);
}
.ink-timeline__item {
  position: relative;
  display: grid;
  grid-template-columns: 40px 16px 1fr;
  column-gap: var(--space-3);
  padding-bottom: var(--space-4);
}
.ink-timeline__item:last-child {
  padding-bottom: 0;
}
.ink-timeline__item::before {
  content: "";
  position: absolute;
  left: 59.5px;
  top: 22px;
  bottom: -2px;
  width: 1px;
  background: var(--line);
}
.ink-timeline__item:last-child::before {
  display: none;
}
.ink-timeline__time {
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 20px;
  color: var(--ink-tertiary);
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.ink-timeline__mark {
  position: relative;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  box-sizing: border-box;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-full);
  color: var(--ink-tertiary);
}
.ink-timeline__item--working .ink-timeline__mark,
.ink-timeline__item--thinking .ink-timeline__mark {
  border-color: var(--ink);
}
.ink-timeline__item--working .ink-timeline__mark::after,
.ink-timeline__item--thinking .ink-timeline__mark::after {
  --ink-live: var(--ink);
  content: "";
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: var(--ink);
}
.ink-timeline__item--working .ink-timeline__mark::after,
.ink-timeline__item--thinking .ink-timeline__mark::after {
  grid-area: 1 / 1;
  animation: ink-breathe-dot 2s var(--ease-in-out) infinite;
}
.ink-timeline__item--working .ink-timeline__mark::before {
  --ink-live: var(--ink);
  content: "";
  grid-area: 1 / 1;
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  animation: ink-ripple 2s var(--ease-out) infinite;
}
.ink-timeline__item--needs .ink-timeline__mark {
  background: var(--invert);
  border-color: var(--invert);
}
.ink-timeline__item--needs .ink-timeline__mark::after {
  content: "";
  width: 4px;
  height: 4px;
  border-radius: var(--radius-full);
  background: var(--on-invert);
}
.ink-timeline__item--blocked .ink-timeline__mark {
  border-style: dashed;
}
.ink-timeline__item--error .ink-timeline__mark {
  color: var(--danger);
  border-color: var(--danger);
}
.ink-timeline__main {
  min-width: 0;
}
.ink-timeline__title {
  font-size: 14px;
  line-height: 20px;
}
.ink-timeline__agent {
  font-weight: 500;
  margin-right: 6px;
}
.ink-timeline__detail {
  margin-top: 2px;
  font-size: 13px;
  line-height: 18px;
  color: var(--ink-secondary);
}
</style>
