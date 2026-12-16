<script lang="ts" setup>
import { computed } from "vue";

import { Cues } from "../utils/cues";

const {
  at,
  for: takes = 1.2,
  from = 0,
  to,
} = defineProps<{
  at?: number;
  for?: number;
  from?: number;
  to: number;
}>();

const style = computed(() => ({ ...Cues.style({ at, for: takes }), "--from": from, "--to": to }));
</script>

<template>
  <span :aria-label="String(to)" :style="style" class="ink-cue ink-count" role="img" />
</template>
