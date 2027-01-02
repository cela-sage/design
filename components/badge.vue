<script lang="ts" setup>
const { hue, needs = false } = defineProps<{
  /** The colour of the line or the face it names, where the two stand in one view. */
  hue?: string;
  needs?: boolean;
}>();
</script>

<template>
  <span
    :class="{ 'ink-badge--hued': hue, 'ink-badge--needs': needs }"
    :style="hue ? { '--ink-hue': hue } : undefined"
    class="ink-badge"
  >
    <slot />
  </span>
</template>
