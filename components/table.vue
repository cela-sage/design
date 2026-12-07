<script lang="ts" setup>
const { dim, stack = false } = defineProps<{ dim?: 2 | 3 | 4 | 5; stack?: boolean }>();
</script>

<template>
  <div :data-dim="dim" :data-stack="stack || undefined" class="ink-table">
    <table class="ink-table__grid">
      <slot />
    </table>
  </div>
</template>
