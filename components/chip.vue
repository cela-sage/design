<script lang="ts" setup>
import { useTemplateRef, watch } from "vue";
import { vPress } from "../directives/press";
import { Feel } from "../utils/feel";

type Size = "xs" | "sm";

const {
  count,
  selected = false,
  size = "sm",
  disabled,
} = defineProps<{
  /** Hidden at zero, so an empty filter reads as just its label. */
  count?: number;
  selected?: boolean;
  size?: Size;
  disabled?: boolean;
}>();

const countEl = useTemplateRef<HTMLElement>("countEl");
// The click that turned it on, so a keyboard toggle lands the count without motion.
let cause: Event | undefined;

watch(
  () => selected,
  (on) => {
    if (on && countEl.value) void Feel.pop(countEl.value, { event: cause });
    cause = undefined;
  },
);
</script>

<template>
  <button
    v-press
    :aria-pressed="selected"
    :data-size="size"
    :disabled="disabled"
    class="chip inline-flex items-center gap-1.5"
    type="button"
    @click="cause = $event"
  >
    <slot />
    <span v-if="count" ref="countEl" class="chip-count typo-mono-micro">{{ count }}</span>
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

.chip-count {
  @apply inline-block opacity-75;
}
</style>
