<script lang="ts" setup>
import { computed } from "vue";

import { Cues } from "../utils/cues";

const {
  at,
  enter = "in",
  for: takes,
  leave = "fade",
  out,
  outFor,
  tag = "div",
} = defineProps<{
  at?: number;
  enter?: Cues.Enter;
  for?: number;
  leave?: Cues.Leave;
  out?: number;
  outFor?: number;
  tag?: string;
}>();

const style = computed(() => Cues.style({ at, for: takes, out, outFor }));
</script>

<template>
  <component :is="tag" :class="Cues.classes(enter, leave)" :style="style">
    <slot />
  </component>
</template>
