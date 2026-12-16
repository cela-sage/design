<script lang="ts" setup>
import { computed, onMounted, useAttrs, useId, useTemplateRef } from "vue";

import type { IconName } from "../utils/icons";

import Icon from "./icon.vue";

defineOptions({ inheritAttrs: false });

const {
  autofocus = false,
  error,
  hint,
  icon,
  id: given,
  label,
  mono = false,
  size = "md",
} = defineProps<{
  autofocus?: boolean;
  error?: string;
  hint?: string;
  icon?: IconName;
  id?: string;
  label?: string;
  mono?: boolean;
  size?: "lg" | "md";
}>();

const value = defineModel<string>({ default: "" });
const id = given ?? useId();
const field = useTemplateRef<HTMLInputElement>("field");
const attrs = useAttrs();
const canClear = computed(() => attrs.type === "search" && !!value.value);

const clear = (): void => {
  value.value = "";
  field.value?.focus();
};

onMounted(() => {
  if (autofocus) field.value?.focus({ preventScroll: true });
});
</script>

<template>
  <div :class="[{ 'ink-field--error': error }, $attrs.class]" class="ink-field">
    <label v-if="label" :for="id" class="ink-field__label">{{ label }}</label>
    <div :class="`ink-input--${size}`" class="ink-input">
      <Icon v-if="icon" :name="icon" />
      <input
        ref="field"
        type="text"
        v-bind="{ ...$attrs, class: undefined }"
        :id="id"
        v-model="value"
        :aria-describedby="error || hint ? `${id}-note` : undefined"
        :aria-invalid="error ? 'true' : undefined"
        :class="{ 'ink-input__el--mono': mono }"
        class="ink-input__el"
      />
      <button v-if="canClear" aria-label="Clear" class="ink-input__clear" type="button" @click="clear">
        <Icon :size="14" name="x" />
      </button>
    </div>
    <div v-if="error || hint" :id="`${id}-note`" class="ink-field__note">
      <Icon v-if="error" :size="12" name="x" />
      {{ error || hint }}
    </div>
  </div>
</template>
