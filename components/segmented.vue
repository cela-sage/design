<script lang="ts" setup generic="T extends string">
import { useResizeObserver } from "@vueuse/core";
import { nextTick, onMounted, ref, watch, type Component } from "vue";

import { Feel } from "../utils/feel";
import { vPress } from "../directives/press";
import Icon from "./icon.vue";

const model = defineModel<T>({ required: true });

const {
  fill = false,
  options,
  variant = "track",
} = defineProps<{
  /** Stretches across the row, and falls back to each option's icon when the labels no longer fit. */
  fill?: boolean;
  options: {
    count?: number;
    hint?: string;
    icon?: Component;
    label: string;
    value: T;
  }[];
  variant?: "track" | "bare";
}>();

const groupRef = ref<HTMLElement>();
const highlightRef = ref<HTMLElement>();

// The click that picked the option, so a keyboard pick moves the pill without motion.
let cause: Event | undefined;

function pick(value: T, event: Event): void {
  cause = event;
  model.value = value;
}

function positionHighlight(animated: boolean) {
  const group = groupRef.value;
  const highlight = highlightRef.value;
  if (!group || !highlight) return;
  const active = group.querySelector<HTMLElement>(
    `[data-value="${CSS.escape(model.value)}"]`,
  );
  if (!active) return;

  const from = highlight.getBoundingClientRect();
  // offset* is relative to the padding edge — same containing block absolute
  // `left` uses — so the border on .segmented doesn't skew the pill.
  highlight.style.left = `${active.offsetLeft}px`;
  highlight.style.width = `${active.offsetWidth}px`;
  if (animated) void Feel.glide(highlight, from, { event: cause });
  cause = undefined;
}

onMounted(() => {
  void nextTick(() => positionHighlight(false));
});

watch(model, () => positionHighlight(true));
watch(
  () => options,
  () => void nextTick(() => positionHighlight(false)),
  { deep: true },
);

useResizeObserver(groupRef, () => positionHighlight(false));
</script>

<template>
  <div ref="groupRef" :data-fill="fill" :data-variant="variant" class="segmented" role="radiogroup">
    <span ref="highlightRef" aria-hidden="true" class="segmented__highlight" />
    <button
      v-for="option in options"
      :key="option.value"
      v-press.still
      :aria-checked="model === option.value"
      :data-tip="option.hint"
      :data-value="option.value"
      class="segmented-option"
      role="radio"
      type="button"
      @click="pick(option.value, $event)"
    >
      <Icon v-if="option.icon" :icon="option.icon" class="segmented-icon" size="xs" />
      <span class="segmented-label">{{ option.label }}</span>
      <span
        v-if="option.count != null"
        class="typo-mono-micro tabular-nums opacity-60"
      >
        {{ option.count }}
      </span>
    </button>
  </div>
</template>

<style scoped>
.segmented {
  @apply relative inline-flex items-center gap-0.5;
  @apply rounded-full p-0.5;
  @apply bg-sunken border-border border;

  &[data-variant="bare"] {
    @apply border-transparent bg-transparent;
  }

  &[data-fill="true"] {
    @apply @container flex w-full;

    .segmented-option {
      @apply flex-auto justify-center px-2.5;
    }
    .segmented-icon {
      @apply hidden;
    }
  }
}

@container (width < 280px) {
  .segmented[data-fill="true"] {
    .segmented-option {
      @apply gap-0;
    }
    .segmented-label {
      @apply sr-only;
    }
    .segmented-icon {
      @apply block;
    }
  }
}

.segmented__highlight {
  @apply absolute top-0.5 bottom-0.5;
  @apply rounded-full shadow-sm;
  @apply bg-raised pointer-events-none;
}

.segmented-option {
  @apply relative z-10 flex items-center gap-1.5;
  @apply h-8 rounded-full px-3;
  @apply typo-caption-strong cursor-pointer outline-primary transition-colors;

  &[aria-checked="false"] {
    @apply text-muted hover:text-fg;
  }
  &[aria-checked="true"],
  &[data-pressed] {
    @apply text-fg;
  }
  &[data-pressed] {
    @apply transition-none;
  }
  &:focus-visible {
    @apply focus-ring;
  }
}
</style>
