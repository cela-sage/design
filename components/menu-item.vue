<script lang="ts" setup>
import { computed } from "vue";

import type { IconName } from "../utils/icons";

import Icon from "./icon.vue";

const {
  checked = undefined,
  current = false,
  danger = false,
  detail,
  disabled = false,
  icon,
  kbd,
  opens = false,
  radio = false,
} = defineProps<{
  checked?: boolean;
  current?: boolean;
  danger?: boolean;
  detail?: string;
  disabled?: boolean;
  icon?: IconName;
  kbd?: string;
  opens?: boolean;
  radio?: boolean;
}>();

const role = computed(() => {
  if (checked === undefined) return "menuitem";
  return radio ? "menuitemradio" : "menuitemcheckbox";
});
</script>

<template>
  <button
    :aria-checked="checked"
    :aria-current="current || undefined"
    :class="{ 'ink-menu__item--danger': danger, 'ink-menu__item--detail': detail }"
    :disabled="disabled"
    :role="role"
    class="ink-menu__item"
    tabindex="-1"
    type="button"
  >
    <slot name="lead"><Icon v-if="icon" :name="icon" /></slot>
    <span class="ink-menu__label">
      <slot />
      <span v-if="detail" class="ink-menu__detail">{{ detail }}</span>
    </span>
    <slot name="end" />
    <Icon v-if="opens && !disabled" :size="14" class="ink-menu__opens" name="chevronRight" />
    <kbd v-if="kbd" class="ink-kbd">{{ kbd }}</kbd>
    <Icon v-if="checked" class="ink-menu__check" name="check" />
  </button>
</template>
