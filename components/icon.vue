<script lang="ts" setup>
import { computed, type Component } from "vue";
const { icon, size = "md" } = defineProps<{
  icon: Component;
  size?: "xs" | "sm" | "base" | "md" | "lg" | "xl";
}>();

const px = computed(() => {
  const map = { xs: 12, sm: 14, base: 16, md: 16, lg: 18, xl: 20 } as const;
  return map[size];
});
</script>

<template>
  <component :is="icon" :size="px" />
</template>
