<script lang="ts" setup>
defineOptions({ inheritAttrs: false });

const model = defineModel<string>();

const {
  disabled,
  invalid,
  placeholder,
  readonly,
  type = "text",
  variant = "field",
} = defineProps<{
  disabled?: boolean;
  /** The field only turns its border; the message and its shaking mark are a FieldMessage beside it. */
  invalid?: boolean;
  placeholder?: string;
  readonly?: boolean;
  type?: "search" | "text";
  /** `bare` where the parent is already the field surface, so the two never box each other. */
  variant?: "bare" | "field";
}>();

defineSlots<{ leading?: () => unknown }>();
</script>

<template>
  <!-- With something leading, the label is the field and the input inside it goes bare. -->
  <label
    v-if="$slots.leading"
    :data-disabled="disabled"
    :data-invalid="invalid"
    :data-variant="variant"
    class="text-input-shell"
  >
    <slot name="leading" />
    <input
      v-bind="$attrs"
      v-model="model"
      :aria-invalid="invalid"
      :disabled="disabled"
      :placeholder="placeholder"
      :readonly="readonly"
      :type="type"
      class="text-input"
      data-variant="bare"
    />
  </label>
  <input
    v-else
    v-bind="$attrs"
    v-model="model"
    :aria-invalid="invalid"
    :data-variant="variant"
    :disabled="disabled"
    :placeholder="placeholder"
    :readonly="readonly"
    :type="type"
    class="text-input"
  />
</template>

<style scoped>
.text-input {
  @apply typo-body text-fg w-full outline-none;

  &::placeholder {
    @apply text-subtle;
  }

  &:disabled {
    @apply cursor-not-allowed opacity-50;
  }

  &[data-variant="field"] {
    @apply bg-sunken border-border rounded-2xl border px-3 py-2;

    &:focus-visible {
      @apply focus-ring;
    }

    &[aria-invalid="true"] {
      @apply border-error;
    }
  }

  &[data-variant="bare"] {
    @apply min-w-0 flex-1 border-0 bg-transparent p-0;
  }

  /* Chrome's clear affordance is a grey glyph that ignores the theme. */
  &[type="search"]::-webkit-search-cancel-button {
    @apply hidden;
  }
}

.text-input-shell {
  @apply text-subtle flex w-full cursor-text items-center gap-2;

  &[data-variant="field"] {
    @apply bg-sunken border-border rounded-2xl border px-3 py-2;

    &:has(.text-input:focus-visible) {
      @apply focus-ring text-muted;
    }

    &[data-invalid="true"] {
      @apply border-error text-error;
    }
  }

  &[data-disabled="true"] {
    @apply cursor-not-allowed;
  }
}
</style>
