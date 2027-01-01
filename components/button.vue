<script lang="ts" setup>
const {
  kbd,
  size = "md",
  variant = "secondary",
} = defineProps<{
  kbd?: string;
  size?: "lg" | "md" | "sm" | "xs";
  variant?: "danger" | "ghost" | "primary" | "secondary";
}>();
</script>

<template>
  <button :class="[`ink-btn--${variant}`, `ink-btn--${size}`]" class="ink-btn" type="button">
    <slot />
    <kbd v-if="kbd" class="ink-kbd">{{ kbd }}</kbd>
  </button>
</template>
