<script lang="ts" setup>
const { needs = false } = defineProps<{ needs?: boolean }>();
</script>

<template>
  <span :class="{ 'ink-badge--needs': needs }" class="ink-badge"><slot /></span>
</template>
