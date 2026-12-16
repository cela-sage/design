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

<style scoped>
.ink-switch {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
}
.ink-switch__track {
  appearance: none;
  position: relative;
  flex: none;
  width: 32px;
  height: 20px;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--line);
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-switch__thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--ink-secondary);
  transition:
    transform var(--duration-quick) var(--ease-out),
    background-color var(--duration-quick) var(--ease-out),
    border-color var(--duration-quick) var(--ease-out);
}
.ink-switch__track[aria-checked="true"] {
  background: var(--invert);
}
.ink-switch__track[aria-checked="true"] .ink-switch__thumb {
  transform: translateX(12px);
  background: var(--on-invert);
}
.ink-switch__track:disabled {
  cursor: not-allowed;
}
.ink-switch__track:disabled .ink-switch__thumb {
  background: var(--ink-disabled);
}
.ink-switch__track:disabled[aria-checked="true"] .ink-switch__thumb {
  background: var(--ink-disabled);
}
.ink-switch__text {
  min-width: 0;
}
.ink-switch__label {
  display: block;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
}
.ink-switch__desc {
  font-size: 13px;
  line-height: 18px;
  color: var(--ink-secondary);
}
.ink-switch--disabled .ink-switch__label {
  color: var(--ink-disabled);
  cursor: not-allowed;
}
</style>
