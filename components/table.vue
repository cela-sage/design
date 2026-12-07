<script lang="ts" setup>
const { dim } = defineProps<{ dim?: 2 | 3 | 4 | 5 }>();
</script>

<template>
  <div :data-dim="dim" class="ink-table">
    <table class="ink-table__grid">
      <slot />
    </table>
  </div>
</template>
