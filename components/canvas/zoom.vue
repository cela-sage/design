<script lang="ts" setup>
import { Minus, Plus } from "@lucide/vue";
import { computed } from "vue";

import { ZOOM_STEP } from "../../utils/geometry";
import IconButton from "../icon-button.vue";
import Surface from "../surface.vue";
import type { Variant } from "../surface.vue";

const { variant = "raised", zoom } = defineProps<{
  variant?: Variant;
  zoom: number;
}>();
const emit = defineEmits<{
  step: [factor: number];
  reset: [];
}>();

const percent = computed((): string => `${Math.round(zoom * 100)}%`);
</script>

<template>
  <!-- Chrome, not background: without this the press bubbles to the root, a
       marquee starts, and pointer capture eats the button's click. -->
  <Surface
    class="canvas-zoom-pill"
    pad="none"
    shape="pill"
    :variant="variant"
    @pointerdown.stop
  >
    <IconButton
      :icon="Minus"
      label="Zoom out"
      size="xs"
      @click="emit('step', 1 / ZOOM_STEP)"
    />
    <button
      class="typo-mono-pico text-muted min-w-11 cursor-pointer text-center"
      type="button"
      @click="emit('reset')"
    >
      {{ percent }}
    </button>
    <IconButton
      :icon="Plus"
      label="Zoom in"
      size="xs"
      @click="emit('step', ZOOM_STEP)"
    />
  </Surface>
</template>

<style scoped>
.canvas-zoom-pill {
  @apply flex items-center gap-0.5 px-1 py-0.5;
}
</style>
