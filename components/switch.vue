<script lang="ts" setup>
import { useId } from "vue";

defineOptions({ inheritAttrs: false });

const {
  description,
  disabled = false,
  id: given,
  label,
} = defineProps<{
  description?: string;
  disabled?: boolean;
  id?: string;
  label?: string;
}>();

const on = defineModel<boolean>({ default: false });
const id = given ?? useId();

const toggle = (): void => {
  if (!disabled) on.value = !on.value;
};
</script>

<template>
  <div :class="[{ 'ink-switch--disabled': disabled }, $attrs.class]" class="ink-switch">
    <button
      v-bind="{ ...$attrs, class: undefined }"
      :id="id"
      :aria-checked="on"
      :aria-describedby="description ? `${id}-desc` : undefined"
      :aria-labelledby="label ? `${id}-label` : undefined"
      :disabled="disabled"
      class="ink-switch__track"
      role="switch"
      type="button"
      @click="toggle"
    >
      <span class="ink-switch__thumb" />
    </button>
    <div v-if="label" class="ink-switch__text">
      <label :id="`${id}-label`" :for="id" class="ink-switch__label">{{ label }}</label>
      <div v-if="description" :id="`${id}-desc`" class="ink-switch__desc">{{ description }}</div>
    </div>
  </div>
</template>
