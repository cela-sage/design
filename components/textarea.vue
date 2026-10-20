<script lang="ts" setup>
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";

const model = defineModel<string>();

const {
  autoFit,
  disabled,
  invalid,
  maxRows,
  placeholder,
  readonly,
  rows,
  variant = "field",
} = defineProps<{
  autoFit?: boolean;
  disabled?: boolean;
  /** The field only turns its border; the message and its shaking mark are a FieldMessage beside it. */
  invalid?: boolean;
  maxRows?: number;
  placeholder?: string;
  readonly?: boolean;
  rows?: number;
  /** `bare` where the parent is already the field surface, so the two never box each other. */
  variant?: "bare" | "field";
}>();

const el = useTemplateRef<HTMLTextAreaElement>("el");
const capped = ref(false);

/* Resetting to auto first is what keeps `rows` as the floor: an unsized textarea
   still measures at least that tall. */
function fit(): void {
  const node = el.value;
  if (!autoFit || !node) return;
  node.style.height = "auto";
  node.style.height = `${node.scrollHeight}px`;
  capped.value = node.scrollHeight > node.offsetHeight;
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
    :aria-invalid="invalid"
    :data-auto-fit="autoFit"
    :data-capped="capped"
    :data-variant="variant"
    :style="{ '--max-rows': maxRows }"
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
    --textarea-chrome: calc(var(--spacing) * 4 + 2px);

    &:focus-visible {
      @apply focus-ring;
    }

    &[aria-invalid="true"] {
      @apply border-error;
    }
  }

  &[data-variant="bare"] {
    @apply border-0 bg-transparent p-0;
  }

  /* Without --max-rows the calc is invalid, so max-height falls back to none. */
  &[data-auto-fit="true"] {
    @apply max-h-[calc(var(--max-rows)*1lh+var(--textarea-chrome,0px))] overflow-y-hidden;

    &[data-capped="true"] {
      @apply overflow-y-auto;
    }
  }
}
</style>
