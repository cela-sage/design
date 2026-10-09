<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";
import { MOTION_DURATION, popIn, prefersReducedMotion, reveal } from "../utils/motion";
import ResponsiveBox from "./responsive-box.vue";
import Surface from "./surface.vue";
import type { Responsive, Shape, Variant } from "./surface.vue";

import { onClickOutside } from "@vueuse/core";

type IslandPosition =
  | "b"
  | "bl"
  | "br"
  | "l"
  | "r"
  | "t"
  | "tl"
  | "tr"
  | "tr-stacked";

const {
  axis,
  hover = true,
  glass = "liquid",
  position,
  inline,
  shape = "island",
  dismissOnOutsideClick,
} = defineProps<{
  position?: IslandPosition;
  inline?: boolean;
  hover?: boolean;
  dismissOnOutsideClick?: boolean;
  glass?: "default" | "liquid" | "none";
  /** `height` hands width back to the parent — for an island sized by its row. */
  axis?: Responsive["axis"];
  /** `pill` only reads fully round while the island rests at ISLAND_ROW_HEIGHT. */
  shape?: Shape;
}>();

const emit = defineEmits<{
  "update:expanded": [boolean];
}>();

const open = defineModel<boolean>("open", { default: false });

const hovering = ref(false);
const HOVER_INTENT_DELAY = 100;

let enterTimer: ReturnType<typeof setTimeout> | undefined;
const onPointerEnter = () => {
  clearTimeout(enterTimer);
  enterTimer = setTimeout(() => (hovering.value = true), HOVER_INTENT_DELAY);
};
const onPointerLeave = () => {
  clearTimeout(enterTimer);
  hovering.value = false;
};
onBeforeUnmount(() => clearTimeout(enterTimer));

const toggle = () => (open.value = !open.value);
const close = () => (open.value = false);

const expanded = computed(() => open.value || (hover && hovering.value));

watch(expanded, (val) => emit("update:expanded", val), { immediate: true });

// `inline` drops the edge insets but keeps the position's scale origin.
const floating = computed(() => !inline && !!position);

const SURFACE_VARIANT: Record<NonNullable<typeof glass>, Variant> = {
  default: "glass",
  liquid: "glass-liquid",
  none: "raised",
};

// Gravity corner, so content doesn't drift while the box tweens.
const anchorX = computed<"end" | "start">(() =>
  position?.includes("r") ? "end" : "start",
);
const anchorY = computed<"end" | "start">(() =>
  position?.startsWith("b") ? "end" : "start",
);

const rootEl = useTemplateRef<HTMLElement>("rootEl");
onClickOutside(rootEl, () => {
  if (dismissOnOutsideClick) close();
});

onMounted(() => {
  const el = rootEl.value;
  if (!el) return;
  if (prefersReducedMotion()) {
    el.style.opacity = "1";
    el.style.transform = "";
    return;
  }
  el.style.opacity = "0";
  el.style.transform = "scale(0.95)";
  popIn(el, { duration: MOTION_DURATION.snappy });
});
</script>

<script lang="ts">
// Every top-row island rests here; `shape="pill"` only reads round at this height.
export const ISLAND_ROW_HEIGHT = 56;
</script>

<template>
  <div
    ref="rootEl"
    :data-expanded="expanded"
    :data-floating="floating"
    :data-position="position"
    class="island"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
  >
    <Surface
      :responsive="{ anchorX, anchorY, axis }"
      :shape="shape"
      :variant="SURFACE_VARIANT[glass]"
      pad="none"
    >
      <slot :close="close" :expanded="expanded" :open="open" :toggle="toggle" />
    </Surface>
  </div>
</template>

<style scoped>
.island {
  /* Expandable body: mark a child with data-island-reveal; open follows data-expanded. */
  :deep([data-island-reveal]) {
    @apply grid w-0 min-w-0 transition-[grid-template-rows] duration-(--duration-base) ease-out;
    grid-template-rows: 0fr;
  }
  &[data-expanded="true"] :deep([data-island-reveal]) {
    @apply w-auto;
    grid-template-rows: 1fr;
  }
  :deep([data-island-reveal] > *) {
    @apply min-w-0 overflow-hidden;
  }

  /* Origin at the gravity corner so the island scales from where it's anchored;
     the edge insets ride on [data-floating] because `inline` opts out of them. */
  &[data-position="b"] {
    @apply origin-bottom;

    &[data-floating="true"] {
      @apply absolute right-4 bottom-4 left-4 z-10;
    }
  }
  &[data-position="bl"] {
    @apply origin-bottom-left;

    &[data-floating="true"] {
      @apply absolute bottom-4 left-4 z-20;
    }
  }
  &[data-position="br"] {
    @apply origin-bottom-right;

    &[data-floating="true"] {
      @apply absolute right-4 bottom-4 z-20;
    }
  }
  &[data-position="l"] {
    @apply origin-left;

    &[data-floating="true"] {
      @apply absolute top-4 bottom-4 left-4 z-20;
    }
  }
  &[data-position="r"] {
    @apply origin-right;

    &[data-floating="true"] {
      @apply absolute top-4 right-4 bottom-4 z-20;
    }
  }
  &[data-position="t"] {
    @apply origin-top;

    &[data-floating="true"] {
      @apply absolute top-4 right-4 left-4 z-10;
    }
  }
  &[data-position="tl"] {
    @apply origin-top-left;

    &[data-floating="true"] {
      @apply absolute top-4 left-4 z-20;
    }
  }
  &[data-position="tr"] {
    @apply origin-top-right;

    &[data-floating="true"] {
      @apply absolute top-4 right-4 z-20;
    }
  }
  /* 80px = top-4 + ISLAND_ROW_HEIGHT + that same gap, so it clears the `tr` island. */
  &[data-position="tr-stacked"] {
    @apply origin-top-right;

    &[data-floating="true"] {
      @apply absolute top-20 right-4 z-20;
    }
  }
}
</style>
