<script lang="ts" setup>
import { computed } from "vue";

/** Both from 0 to 1: how far along, and how full. */
export interface ChartPoint {
  x: number;
  y: number;
}

const { ahead, empty, label, points } = defineProps<{
  /** Where it is heading, dotted from the last point. */
  ahead?: ChartPoint;
  /** From how far along there is nothing left, from 0 to 1. */
  empty?: number;
  /** What it shows, in words. */
  label: string;
  points: ChartPoint[];
}>();

const at = ({ x, y }: ChartPoint): string => `${x * 100},${100 - y * 100}`;
const percent = (share: number): string => `${share * 100}%`;

const line = computed(() => points.map(at).join(" "));
const first = computed(() => points.at(0));
const last = computed(() => points.at(-1));
</script>

<template>
  <div :aria-label="label" class="ink-line-chart" role="img">
    <span v-if="empty !== undefined" :style="{ left: percent(empty) }" class="ink-line-chart__empty" />
    <svg v-if="first && last" class="ink-line-chart__plot" preserveAspectRatio="none" viewBox="0 0 100 100">
      <line class="ink-line-chart__full" x1="0" x2="100" y1="0" y2="0" />
      <polygon :points="`${first.x * 100},100 ${line} ${last.x * 100},100`" class="ink-line-chart__area" />
      <polyline v-if="ahead" :points="`${at(last)} ${at(ahead)}`" class="ink-line-chart__ahead" />
      <polyline :points="line" class="ink-line-chart__line" />
    </svg>
    <span v-if="last" :style="{ bottom: percent(last.y), left: percent(last.x) }" class="ink-line-chart__now" />
  </div>
</template>

<style scoped>
.ink-line-chart {
  position: relative;
  height: 36px;
}
.ink-line-chart__plot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: none;
  stroke-linejoin: round;
}
.ink-line-chart__plot > * {
  vector-effect: non-scaling-stroke;
}
.ink-line-chart__full,
.ink-line-chart__ahead {
  stroke: var(--ink-tertiary);
  stroke-dasharray: 2 3;
}
.ink-line-chart__area {
  fill: color-mix(in srgb, var(--ink) 5%, transparent);
}
.ink-line-chart__line {
  stroke: currentColor;
  stroke-width: 1.5;
}
.ink-line-chart__now {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: var(--radius-full);
  background: currentColor;
  transform: translate(-50%, 50%);
}
.ink-line-chart__empty {
  position: absolute;
  inset-block: 0;
  right: 0;
  border-radius: var(--radius-xs);
  background: color-mix(in srgb, var(--ink) 10%, transparent);
}
</style>
