<script lang="ts" setup>
const model = defineModel<string>();

const {
  disabled,
  placeholder,
  readonly,
  type = "text",
  variant = "field",
} = defineProps<{
  disabled?: boolean;
  placeholder?: string;
  readonly?: boolean;
  type?: "search" | "text";
  /** `bare` where the parent is already the field surface, so the two never box each other. */
  variant?: "bare" | "field";
}>();
</script>

<template>
  <input
    v-model="model"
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
      outline: 2px solid var(--primary);
      outline-offset: 2px;
    }
  }

  &[data-variant="bare"] {
    @apply border-0 bg-transparent p-0;
  }

  /* Chrome's clear affordance is a grey glyph that ignores the theme. */
  &[type="search"]::-webkit-search-cancel-button {
    @apply hidden;
  }
}
</style>
