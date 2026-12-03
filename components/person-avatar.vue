<script lang="ts" setup>
import { computed } from "vue";

const { name, size = 32 } = defineProps<{
  name?: string;
  size?: number;
}>();

const initials = computed(() => {
  const parts = (name ?? "?").trim().split(/\s+/);
  const first = (parts[0] ?? "?").charAt(0);
  return (first + (parts.length > 1 ? (parts.at(-1) ?? "").charAt(0) : "")).toUpperCase();
});
</script>

<template>
  <span :style="{ '--s': `${size}px` }" aria-hidden="true" class="ink-person">{{ initials }}</span>
</template>
