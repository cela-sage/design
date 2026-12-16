<script lang="ts" setup>
import type { IconName } from "../utils/icons";

import Icon from "./icon.vue";

const {
  disabled = false,
  label,
  letter,
  pressed = false,
  reason,
  reasonIcon,
} = defineProps<{
  disabled?: boolean;
  label?: string;
  letter: string;
  pressed?: boolean;
  reason?: string;
  reasonIcon?: IconName;
}>();

const slots = defineSlots<{ default?: () => unknown }>();
</script>

<template>
  <label v-if="slots.default" class="ink-question__option ink-question__option--typed" :data-picked="pressed">
    <kbd class="ink-question__letter">{{ letter }}</kbd>
    <slot />
  </label>
  <button v-else :aria-pressed="pressed" :disabled="disabled" class="ink-question__option" type="button">
    <kbd class="ink-question__letter">{{ letter }}</kbd>
    <span class="ink-question__text">
      <span>{{ label }}</span>
      <span v-if="reason || reasonIcon" class="ink-question__reason">
        <Icon v-if="reasonIcon" class="ink-question__reason-icon" :name="reasonIcon" :size="12" />
        {{ reason }}
      </span>
    </span>
  </button>
</template>
