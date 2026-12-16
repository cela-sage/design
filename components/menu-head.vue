<script lang="ts" setup>
import MenuSeparator from "./menu-separator.vue";
</script>

<template>
  <div class="ink-menu__head">
    <slot />
    <MenuSeparator />
  </div>
</template>
