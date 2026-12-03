<script lang="ts" setup>
import { computed } from "vue";

const { usage, usageLabel = "Weekly usage" } = defineProps<{
  usage?: number;
  usageLabel?: string;
}>();

const percent = computed(() => Math.max(0, Math.min(100, Math.round(usage ?? 0))));
</script>

<template>
  <footer class="ink-statusbar">
    <slot />
    <span class="ink-statusbar__gap" />
    <span v-if="typeof usage === 'number'" class="ink-statusbar__usage">
      <span>{{ usageLabel }}</span>
      <span
        :aria-label="usageLabel"
        :aria-valuenow="percent"
        aria-valuemax="100"
        aria-valuemin="0"
        class="ink-statusbar__bar"
        role="progressbar"
      >
        <span :style="{ width: `${percent}%` }" />
      </span>
      <span class="ink-statusbar__value">{{ percent }}%</span>
    </span>
  </footer>
</template>
