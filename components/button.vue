<script lang="ts" setup>
import type { Component } from "vue";
import { vPress } from "../directives/press";
import Icon from "./icon.vue";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link";
type Size = "xs" | "sm";
type Tone = "neutral" | "destructive";

const {
  disabled,
  icon,
  size = "sm",
  to,
  tone = "neutral",
  type = "button",
  variant = "primary",
} = defineProps<{
  disabled?: boolean;
  icon?: Component;
  size?: Size;
  to?: string;
  /** Colours an outline or ghost button, for a reject that stays quieter than a destructive fill. */
  tone?: Tone;
  type?: "button" | "submit";
  variant?: Variant;
}>();
</script>

<template>
  <NuxtLink
    v-if="to"
    v-press
    :aria-disabled="disabled"
    :data-size="size"
    :data-tone="tone"
    :data-variant="variant"
    :tabindex="disabled ? -1 : undefined"
    :to="to"
    class="button"
  >
    <Icon v-if="icon" :icon="icon" size="sm" />
    <slot />
  </NuxtLink>
  <button
    v-else
    v-press
    :data-size="size"
    :data-tone="tone"
    :data-variant="variant"
    :disabled="disabled"
    :type="type"
    class="button"
  >
    <Icon v-if="icon" :icon="icon" size="sm" />
    <slot />
  </button>
</template>

<style scoped>
/* The `btn` look the palette and Claude Design already draw, rebuilt on tokens. */
.button {
  @apply inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-transparent font-sans whitespace-nowrap no-underline transition-[color,background-color,border-color,opacity] duration-(--duration-press) ease-out;

  &[data-size="xs"] {
    @apply typo-caption-strong h-7 px-3;
  }
  &[data-size="sm"] {
    @apply typo-body-strong h-8.5 px-4;
  }

  &[data-pressed] {
    @apply transition-none;
  }

  &[data-variant="primary"] {
    @apply from-primary to-accent text-primary-content inset-shadow-2xs inset-shadow-white/35 bg-linear-to-br shadow-sm hover:opacity-90;
  }
  &[data-variant="secondary"] {
    @apply bg-secondary text-secondary-content hover:opacity-90;
  }
  &[data-variant="destructive"] {
    @apply bg-error text-error-content hover:opacity-90;
  }
  &[data-variant="outline"] {
    @apply border-border bg-raised/22 text-fg hover:border-border-strong hover:bg-raised/42 backdrop-blur-md;
  }
  &[data-variant="ghost"] {
    @apply text-muted hover:bg-sunken hover:text-fg bg-transparent;
  }
  &[data-variant="link"] {
    @apply text-primary-deep hover:text-primary h-auto rounded-sm px-0 hover:underline;
  }

  &[data-variant="outline"][data-tone="destructive"] {
    @apply text-error hover:border-error;
  }
  &[data-variant="ghost"][data-tone="destructive"] {
    @apply text-error hover:bg-error-soft hover:text-error;
  }

  &:focus-visible {
    @apply focus-ring;
  }

  &:disabled,
  &[href][aria-disabled="true"] {
    @apply pointer-events-none cursor-not-allowed opacity-50;
  }

  /* A button the caller marks aria-disabled stays hoverable, so its tip can still say why it is off. */
  &[aria-disabled="true"] {
    @apply cursor-not-allowed opacity-50;
  }
}
</style>
