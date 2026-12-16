<script lang="ts" setup>
import Icon from "./icon.vue";

const { text } = defineProps<{ text: string }>();
</script>

<template>
  <p class="ink-error-line" role="alert">
    <Icon :size="14" name="x" />
    <span>{{ text }}</span>
  </p>
</template>
