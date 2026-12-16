<script lang="ts" setup>
import { computed } from "vue";

import { Cues } from "../utils/cues";

const {
  at,
  for: takes,
  from,
  leave = "back",
  out,
  outFor,
  size = 32,
  x,
  y,
} = defineProps<{
  at?: number;
  for?: number;
  from?: [x: number, y: number];
  leave?: "back" | Cues.Leave;
  out?: number;
  outFor?: number;
  size?: number;
  x: number;
  y: number;
}>();

const classes = computed(() => [
  "ink-drop",
  "ink-cue",
  from ? "ink-flow" : "ink-swell",
  leave === "back" ? undefined : `ink-leave-${leave}`,
]);

const style = computed(() => ({
  ...Cues.style({ at, for: takes, out, outFor }),
  "--drop": `${size}px`,
  "--x0": `${from?.[0] ?? x}px`,
  "--x1": `${x}px`,
  "--y0": `${from?.[1] ?? y}px`,
  "--y1": `${y}px`,
}));
</script>

<template>
  <i :class="classes" :style="style" />
</template>
