<script lang="ts" setup>
const { current = false } = defineProps<{ current?: boolean }>();
</script>

<template>
  <button :aria-current="current ? 'true' : undefined" class="ink-listrow" type="button"><slot /></button>
</template>
