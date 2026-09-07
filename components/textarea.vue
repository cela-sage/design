<script lang="ts" setup>
import { nextTick, onBeforeUnmount, onMounted, useTemplateRef, watch } from "vue";

const model = defineModel<string>();

const {
  autoFit,
  disabled,
  placeholder,
  readonly,
  rows,
  variant = "field",
} = defineProps<{
  autoFit?: boolean;
  disabled?: boolean;
  placeholder?: string;
  readonly?: boolean;
  rows?: number;
  /** `bare` where the parent is already the field surface, so the two never box each other. */
  variant?: "bare" | "field";
}>();

const el = useTemplateRef<HTMLTextAreaElement>("el");

/* Resetting to auto first is what keeps `rows` as the floor: an unsized textarea
   still measures at least that tall. */
function fit(): void {
  const node = el.value;
  if (!autoFit || !node) return;
  node.style.height = "auto";
  node.style.height = `${node.scrollHeight}px`;
}

let observer: ResizeObserver | undefined;
let lastWidth = 0;

onMounted(() => {
  fit();
  if (!autoFit || !el.value) return;
  // Width only: observing our own height would re-trigger on every fit.
  observer = new ResizeObserver((entries) => {
    const width = entries[0]?.contentRect.width ?? 0;
    if (width === lastWidth) return;
    lastWidth = width;
    fit();
  });
  observer.observe(el.value);
});

onBeforeUnmount(() => observer?.disconnect());

watch(model, () => void nextTick(fit));
</script>

<template>
  <textarea
    ref="el"
    v-model="model"
    :data-auto-fit="autoFit"
    :data-variant="variant"
    :disabled="disabled"
    :placeholder="placeholder"
    :readonly="readonly"
    :rows="rows"
    class="textarea"
    @input="fit"
  />
</template>

<style scoped>
.textarea {
  @apply typo-body text-fg w-full resize-none outline-none;

  &::placeholder {
    @apply text-subtle;
  }

  &:disabled {
    @apply cursor-not-allowed opacity-50;
  }

  &[data-variant="field"] {
    @apply bg-sunken border-border rounded-2xl border px-3 py-2;

    &:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
    }
  }

  &[data-variant="bare"] {
    @apply border-0 bg-transparent p-0;
  }

  &[data-auto-fit="true"] {
    @apply overflow-y-hidden;
  }
}
</style>
