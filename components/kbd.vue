<script lang="ts" setup>
import { computed } from "vue";

import { keycaps } from "../utils/kbd";

type Tone = "default" | "inverse";

const { keys, label, tone = "default" } = defineProps<{ keys: string; label?: string; tone?: Tone }>();

const caps = computed(() => keycaps(keys));
</script>

<template>
  <span class="kbd" :data-tone="tone">
    <span class="kbd-caps">
      <kbd v-for="(cap, index) in caps" :key="index">{{ cap }}</kbd>
    </span>
    <span v-if="label" class="kbd-label">{{ label }}</span>
  </span>
</template>
