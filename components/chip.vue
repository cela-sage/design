<script lang="ts" setup>
import type { IconName } from "../utils/icons";

import Icon from "./icon.vue";

const {
  caret = false,
  dot = false,
  icon,
  label,
  mono = false,
  pressed = undefined,
  value,
} = defineProps<{
  caret?: boolean;
  dot?: boolean;
  icon?: IconName;
  label?: string;
  mono?: boolean;
  pressed?: boolean;
  value?: number | string;
}>();
</script>

<template>
  <button :aria-pressed="pressed" :class="{ 'ink-chip--mono': mono }" class="ink-chip" type="button">
    <slot name="lead">
      <span v-if="dot" aria-hidden="true" class="ink-chip__dot" />
      <Icon v-if="icon" :name="icon" :size="14" />
    </slot>
    <span v-if="label" class="ink-chip__label">{{ label }}</span>
    <slot>
      <span class="ink-chip__value">{{ value }}</span>
    </slot>
    <Icon v-if="caret" :size="14" name="chevronDown" />
  </button>
</template>
