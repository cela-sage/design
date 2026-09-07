<script lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { CANVAS } from "./canvas.vue";

export const CANVAS_ITEM_MIN_WIDTH = 200;
export const CANVAS_ITEM_MAX_WIDTH = 1000;
</script>

<script lang="ts" setup>
const position = defineModel<{ x: number; y: number }>("position", {
  required: true,
});
const width = defineModel<number>("width");

const {
  id,
  fixed,
  maxWidth = CANVAS_ITEM_MAX_WIDTH,
  minWidth = CANVAS_ITEM_MIN_WIDTH,
} = defineProps<{
  id: string;
  /** Opts the card out of resizing; its width then comes from its own styling. */
  fixed?: boolean;
  maxWidth?: number;
  minWidth?: number;
}>();

const canvas = inject(CANVAS);
const itemEl = useTemplateRef<HTMLElement>("itemEl");

const selected = computed(() => !!canvas?.isSelected(id));
const dragging = computed(() => !!canvas?.dragging.value && selected.value);

// Editable and clickable children keep their gestures; the card body drags.
const INTERACTIVE = "a,button,input,textarea,select,[contenteditable]";

function move(delta: { x: number; y: number }): void {
  position.value = {
    x: position.value.x + delta.x,
    y: position.value.y + delta.y,
  };
}

// The floor is the item's, not the canvas's, so a card that needs room can say so.
function resize(next: number): void {
  width.value = Math.min(maxWidth, Math.max(minWidth, next));
}

function onPointerDown(event: PointerEvent): void {
  if (event.button !== 0) return;
  // Space means the canvas, so the press falls through and pans instead of dragging.
  if (canvas?.spaceHeld.value) return;
  /* Stop before the interactive check, not after: a press on a button inside the
     card would otherwise reach the canvas and open a marquee underneath it. */
  event.stopPropagation();
  if ((event.target as HTMLElement).closest(INTERACTIVE)) return;
  canvas?.beginItemDrag(id, event);
}

function onHandleDown(event: PointerEvent): void {
  event.stopPropagation();
  canvas?.beginItemResize(id, event);
}

onMounted(() => {
  if (itemEl.value) canvas?.register(id, { el: itemEl.value, move, resize });
});

onBeforeUnmount(() => canvas?.unregister(id));

/* No height: every card grows with its content, because vertical room on the
   canvas is free and hiding a line behind a scrollbar buys nothing. */
const style = computed(() => ({
  left: `${position.value.x}px`,
  top: `${position.value.y}px`,
  width: width.value ? `${width.value}px` : undefined,
  zIndex: canvas?.zOf(id) ?? 0,
}));
</script>

<template>
  <div
    ref="itemEl"
    :data-dragging="dragging"
    :data-selected="selected"
    :style="style"
    class="canvas-item bg-raised"
    @pointerdown="onPointerDown"
  >
    <slot />

    <span
      v-if="!fixed"
      class="canvas-item-handle"
      @pointerdown="onHandleDown"
    />
  </div>
</template>

<style scoped>
.canvas-item {
  @apply absolute cursor-grab rounded-2xl ring-1 ring-transparent ring-offset-1 ring-offset-transparent;

  transition: box-shadow var(--duration-fast) var(--ease-out);

  &[data-selected="true"] {
    @apply ring-primary;

    .canvas-item-handle::after {
      @apply border-primary opacity-100;
    }
  }

  /* Depth is the canvas's stacking order now, so this only carries the lift. */
  &[data-dragging="true"] {
    @apply cursor-grabbing;
  }
}

.canvas-item-handle {
  @apply absolute top-0 -right-1.5 bottom-0 w-2 cursor-ew-resize;

  &::after {
    @apply bg-raised absolute top-1/2 right-0.5 h-8 w-1.5 -translate-y-1/2 rounded-full border opacity-0;

    content: "";
    transition: opacity var(--duration-fast) var(--ease-out);
  }
}
</style>
