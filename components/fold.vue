<script lang="ts" setup>
const { open = true, tag = "div" } = defineProps<{ open?: boolean; tag?: string }>();
</script>

<template>
  <component :is="tag" :data-open="open" :inert="!open" class="ink-fold">
    <div class="ink-fold__body"><slot /></div>
  </component>
</template>
