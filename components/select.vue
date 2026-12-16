<script lang="ts" setup>
import { computed, ref, useAttrs, useId, useTemplateRef } from "vue";

import Icon from "./icon.vue";
import MenuItem from "./menu-item.vue";
import MenuList from "./menu-list.vue";
import Popover from "./popover.vue";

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
const attrs = useAttrs();
const id = given ?? useId();
const isOpen = ref(false);
const button = useTemplateRef<HTMLButtonElement>("button");
const list = computed(() =>
  options.map((option) => (typeof option === "string" ? { label: option, value: option } : option)),
);
const chosen = computed(() => list.value.find((option) => option.value === value.value));
const name = computed(() => label ?? (typeof attrs["aria-label"] === "string" ? attrs["aria-label"] : undefined));

const pick = (next: string): void => {
  value.value = next;
  isOpen.value = false;
  button.value?.focus();
};
</script>

<template>
  <div :class="[{ 'ink-field--error': error }, $attrs.class]" class="ink-field">
    <label v-if="label" :id="`${id}-label`" :for="id" class="ink-field__label">{{ label }}</label>
    <Popover v-model:open="isOpen" align="start">
      <template #trigger>
        <button
          v-bind="{ ...$attrs, class: undefined }"
          :id="id"
          ref="button"
          :aria-describedby="error || hint ? `${id}-note` : undefined"
          :aria-expanded="isOpen"
          :aria-invalid="error ? 'true' : undefined"
          :aria-labelledby="label ? `${id}-label ${id}-value` : undefined"
          :class="`ink-input--${size}`"
          aria-haspopup="menu"
          class="ink-input ink-input--select"
          type="button"
          @keydown.down.prevent="isOpen = true"
          @keydown.up.prevent="isOpen = true"
        >
          <span :id="`${id}-value`" :data-placeholder="chosen ? undefined : ''" class="ink-input__el">
            {{ chosen?.label ?? placeholder }}
          </span>
          <Icon name="chevronDown" />
        </button>
      </template>
      <MenuList :label="name">
        <MenuItem
          v-for="option in list"
          :key="option.value"
          :checked="option.value === value"
          :disabled="option.disabled"
          radio
          @click="pick(option.value)"
        >
          {{ option.label }}
        </MenuItem>
      </MenuList>
    </Popover>
    <div v-if="error || hint" :id="`${id}-note`" class="ink-field__note">
      <Icon v-if="error" :size="12" name="x" />
      {{ error || hint }}
    </div>
  </div>
</template>
