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

<style scoped>
.ink-statusbar__gap {
  flex: 1;
}
.ink-statusbar {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  height: 30px;
  box-sizing: border-box;
  padding: 0 var(--space-4);
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
}
.ink-statusbar__usage {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}
.ink-statusbar__bar {
  width: 56px;
  height: 3px;
  border-radius: 2px;
  background: var(--surface-raised);
  overflow: hidden;
}
.ink-statusbar__bar :deep(span) {
  display: block;
  height: 100%;
  border-radius: 2px;
  background: var(--ink-secondary);
}
.ink-statusbar__value {
  color: var(--ink-secondary);
  font-variant-numeric: tabular-nums;
}
</style>
