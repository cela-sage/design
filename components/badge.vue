<script lang="ts" setup>
type Tone = "primary" | "success" | "warning" | "error" | "info" | "neutral" | "ink";

const { size = "sm", tone = "neutral" } = defineProps<{
  size?: "xs" | "sm";
  tone?: Tone;
}>();
</script>

<template>
  <span :data-size="size" :data-tone="tone" class="badge">
    <slot />
  </span>
</template>

<style scoped>
/* The `badge` look the palette and Claude Design already draw, rebuilt on tokens. */
.badge {
  @apply inline-flex shrink-0 items-center gap-1 rounded-full whitespace-nowrap;

  &[data-size="xs"] {
    @apply typo-meta-strong px-2 py-0.5;
  }
  &[data-size="sm"] {
    @apply typo-caption-medium px-3 py-1;
  }

  &[data-tone="primary"] {
    @apply bg-primary-soft text-primary-deep;
  }
  &[data-tone="success"] {
    @apply bg-success-soft text-success;
  }
  &[data-tone="warning"] {
    @apply bg-warning-soft text-warning;
  }
  &[data-tone="error"] {
    @apply bg-error-soft text-error;
  }
  &[data-tone="info"] {
    @apply bg-info-soft text-info;
  }
  &[data-tone="neutral"] {
    @apply bg-sunken text-muted;
  }
  &[data-tone="ink"] {
    @apply bg-secondary text-secondary-content;
  }
}
</style>
