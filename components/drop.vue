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
  <i
    :class="['ink-drop', 'ink-cue', { 'ink-flow': from, 'ink-swell': !from, [`ink-leave-${leave}`]: leave !== 'back' }]"
    :style="style"
  />
</template>
