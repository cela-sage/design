<script lang="ts" setup>
import { vPress } from "../directives/press";

type Size = "xs" | "sm";

const {
  selected = false,
  size = "sm",
  disabled,
} = defineProps<{
  selected?: boolean;
  size?: Size;
  disabled?: boolean;
}>();
</script>

<template>
  <button
    v-press
    :aria-pressed="selected"
    :data-size="size"
    :disabled="disabled"
    class="chip inline-flex items-center gap-1.5"
    type="button"
  >
    <slot />
  </button>
</template>

<style scoped>
.chip {
  @apply typo-meta-strong cursor-pointer rounded-full border transition-[transform,opacity,color,border-color,background-color] duration-(--duration-press) ease-out disabled:cursor-not-allowed disabled:opacity-50;

  &[data-size="sm"] {
    @apply px-2.5 py-1;
  }
  &[data-size="xs"] {
    @apply px-2 py-0.5;
  }

  &[aria-pressed="false"] {
    @apply border-border bg-raised text-muted hover:border-border-strong hover:text-fg;
  }
  &[aria-pressed="true"] {
    @apply border-primary bg-primary-soft text-primary;
  }
  &:focus-visible {
    @apply focus-ring;
  }
}
</style>
