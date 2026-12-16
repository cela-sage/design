<script lang="ts" setup>
const { goo = 8 } = defineProps<{ goo?: number }>();
</script>

<template>
  <div :style="{ '--ink-goo': `${goo}px` }" aria-hidden="true" class="ink-liquid">
    <slot />
  </div>
</template>
