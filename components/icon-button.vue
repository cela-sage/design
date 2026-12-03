<script lang="ts" setup>
import type { IconName } from "../utils/icons";

import Icon from "./icon.vue";

// pressed defaults to undefined, not false: only a toggle may announce aria-pressed.
const {
  current = false,
  icon,
  label,
  pressed = undefined,
  size = "md",
} = defineProps<{
  current?: boolean;
  icon?: IconName;
  label: string;
  pressed?: boolean;
  size?: "md" | "sm";
}>();
</script>

<template>
  <button
    :aria-current="current ? 'page' : undefined"
    :aria-label="label"
    :aria-pressed="pressed"
    :class="{ 'ink-iconbtn--sm': size === 'sm' }"
    class="ink-iconbtn"
    type="button"
  >
    <slot><Icon v-if="icon" :name="icon" /></slot>
  </button>
</template>
