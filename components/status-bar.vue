<script lang="ts" setup>
import { computed } from "vue";
import Tooltip from "./tooltip.vue";

const {
  usage,
  usageLabel = "Weekly usage",
  usageTip,
} = defineProps<{
  usage?: number;
  usageLabel?: string;
  usageTip?: string;
}>();

const percent = computed(() => Math.max(0, Math.min(100, Math.round(usage ?? 0))));
</script>

<template>
  <footer class="ink-statusbar">
    <slot />
    <span class="ink-statusbar__gap" />
    <Tooltip v-if="typeof usage === 'number'" :label="usageTip ?? ''" :open="usageTip ? undefined : false">
      <span class="ink-statusbar__usage">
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
    </Tooltip>
  </footer>
</template>
