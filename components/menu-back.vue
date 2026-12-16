<script lang="ts" setup>
import MenuItem from "./menu-item.vue";
import MenuSeparator from "./menu-separator.vue";

const { label = "Back" } = defineProps<{ label?: string }>();
const emit = defineEmits<{ back: [] }>();
</script>

<template>
  <MenuItem icon="chevronLeft" @click="emit('back')">{{ label }}</MenuItem>
  <MenuSeparator />
</template>
