<script lang="ts" setup>
import { computed, ref, useAttrs, useId, useTemplateRef } from "vue";

import Icon from "./icon.vue";
import MenuItem from "./menu-item.vue";
import MenuLabel from "./menu-label.vue";
import MenuList from "./menu-list.vue";
import MenuSeparator from "./menu-separator.vue";
import Popover from "./popover.vue";

defineOptions({ inheritAttrs: false });

export interface SelectOption {
  disabled?: boolean;
  label: string;
  value: string;
}

export interface SelectGroup {
  label: string;
  options: (SelectOption | string)[];
}

interface Section {
  label?: string;
  options: SelectOption[];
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
  options: (SelectGroup | SelectOption | string)[];
  placeholder?: string;
  size?: "lg" | "md" | "sm";
}>();

const value = defineModel<string>({ default: "" });
const attrs = useAttrs();
const id = given ?? useId();
const isOpen = ref(false);
const button = useTemplateRef<HTMLButtonElement>("button");
const optionOf = (option: SelectOption | string): SelectOption =>
  typeof option === "string" ? { label: option, value: option } : option;

// Options outside a group gather into one unnamed section, so each group draws under its label after them.
const sections = computed(() =>
  options.reduce<Section[]>((all, one) => {
    if (typeof one !== "string" && "options" in one)
      return [...all, { label: one.label, options: one.options.map(optionOf) }];
    const last = all.at(-1);
    if (last && !last.label) return [...all.slice(0, -1), { options: [...last.options, optionOf(one)] }];
    return [...all, { options: [optionOf(one)] }];
  }, []),
);
const chosen = computed(() =>
  sections.value.flatMap((section) => section.options).find((option) => option.value === value.value),
);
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
        <template v-for="(section, at) in sections" :key="section.label ?? at">
          <MenuSeparator v-if="at" />
          <MenuLabel v-if="section.label">{{ section.label }}</MenuLabel>
          <MenuItem
            v-for="option in section.options"
            :key="option.value"
            :checked="option.value === value"
            :disabled="option.disabled"
            radio
            @click="pick(option.value)"
          >
            {{ option.label }}
          </MenuItem>
        </template>
      </MenuList>
    </Popover>
    <div v-if="error || hint" :id="`${id}-note`" class="ink-field__note">
      <Icon v-if="error" :size="12" name="x" />
      {{ error || hint }}
    </div>
  </div>
</template>
