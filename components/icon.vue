<script lang="ts" setup>
import { ICONS, type IconName } from "../utils/icons";

const { name, size = 16 } = defineProps<{
  name: IconName;
  size?: number;
}>();
</script>

<template>
  <svg
    :height="size"
    :stroke-width="((size < 24 ? 1.25 : 1.5) * 16) / size"
    :width="size"
    aria-hidden="true"
    class="ink-icon"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    viewBox="0 0 16 16"
  >
    <path :d="ICONS[name]" />
  </svg>
</template>
