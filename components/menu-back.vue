<script lang="ts" setup>
import MenuHead from "./menu-head.vue";
import MenuItem from "./menu-item.vue";

const { label = "Back" } = defineProps<{ label?: string }>();
const emit = defineEmits<{ back: [] }>();
</script>

<template>
  <MenuHead>
    <MenuItem icon="chevronLeft" @click="emit('back')">{{ label }}</MenuItem>
    <slot />
  </MenuHead>
</template>
