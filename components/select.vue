<script lang="ts" setup>
import { computed, useId } from "vue";

import Icon from "./icon.vue";

defineOptions({ inheritAttrs: false });

export interface SelectOption {
  disabled?: boolean;
  label: string;
  value: string;
}

const {
  error,
  hint,
  id: given,
  label,
  options,
  placeholder,
  size = "md",
} = defineProps<{
  error?: string;
  hint?: string;
  id?: string;
  label?: string;
  options: (SelectOption | string)[];
  placeholder?: string;
  size?: "lg" | "md" | "sm";
}>();

const value = defineModel<string>({ default: "" });
const id = given ?? useId();
const list = computed(() =>
  options.map((option) => (typeof option === "string" ? { label: option, value: option } : option)),
);
</script>

<template>
  <div :class="[{ 'ink-field--error': error }, $attrs.class]" class="ink-field">
    <label v-if="label" :for="id" class="ink-field__label">{{ label }}</label>
    <div :class="`ink-input--${size}`" class="ink-input ink-input--select">
      <select
        v-bind="{ ...$attrs, class: undefined }"
        :id="id"
        v-model="value"
        :aria-describedby="error || hint ? `${id}-note` : undefined"
        :aria-invalid="error ? 'true' : undefined"
        class="ink-input__el"
      >
        <option v-if="placeholder" disabled value="">{{ placeholder }}</option>
        <option v-for="option in list" :key="option.value" :disabled="option.disabled" :value="option.value">
          {{ option.label }}
        </option>
      </select>
      <Icon name="chevronDown" />
    </div>
    <div v-if="error || hint" :id="`${id}-note`" class="ink-field__note">
      <Icon v-if="error" :size="12" name="x" />
      {{ error || hint }}
    </div>
  </div>
</template>
