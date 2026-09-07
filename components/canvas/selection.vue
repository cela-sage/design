<script lang="ts" setup>
import { computed } from "vue";
import type { CanvasRect } from "../canvas.vue";

const { rect } = defineProps<{ rect?: CanvasRect }>();

const style = computed(() => ({
  height: `${rect?.height ?? 0}px`,
  left: `${rect?.left ?? 0}px`,
  top: `${rect?.top ?? 0}px`,
  width: `${rect?.width ?? 0}px`,
}));
</script>

<template>
  <div v-if="rect" :style="style" class="canvas-selection" />
</template>

<style scoped>
/* Sized in screen pixels rather than plane units, so the border stays one crisp
   pixel at every zoom. No z-index: sitting after the plane in the canvas is what
   puts it over the cards, and staying inside the canvas is what keeps it under
   the islands. */
.canvas-selection {
  @apply border-primary bg-primary/15 pointer-events-none absolute rounded-xs border;
}
</style>
