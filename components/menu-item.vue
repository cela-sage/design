<script lang="ts" setup>
import type { Component } from "vue";
import { vPress } from "../directives/press";
import Icon from "./icon.vue";
type Tone = "neutral" | "destructive";

const {
  icon,
  tone = "neutral",
  to,
  disabled,
  ariaPressed,
} = defineProps<{
  icon?: Component;
  tone?: Tone;
  to?: string;
  disabled?: boolean;
  ariaPressed?: boolean;
}>();
</script>

<template>
  <NuxtLink
    v-if="to"
    v-press
    :data-tone="tone"
    :to="to"
    class="menu-item flex w-full items-center gap-2.5"
  >
    <Icon v-if="icon" :icon="icon" size="sm" />
    <slot />
  </NuxtLink>
  <button
    v-else
    v-press
    :aria-pressed="ariaPressed"
    :data-tone="tone"
    :disabled="disabled"
    class="menu-item flex w-full items-center gap-2.5"
    type="button"
  >
    <Icon v-if="icon" :icon="icon" size="sm" />
    <slot />
  </button>
</template>

<style scoped>
.menu-item {
  @apply typo-body cursor-pointer rounded-2xl px-2 py-1.5 text-left outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50;

  &[data-tone="neutral"] {
    @apply text-muted;

    &:hover,
    &:focus-visible {
      @apply text-fg bg-primary-soft;
    }
  }
  &[data-tone="destructive"] {
    @apply text-muted;

    &:hover,
    &:focus-visible {
      @apply text-error bg-error-soft;
    }
  }
}
</style>
