<script lang="ts" setup generic="T extends string">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { useResizeObserver } from "@vueuse/core";

const {
  anchorX = "start",
  anchorY = "start",
  axis = "both",
  order = "both",
  case: activeCase,
} = defineProps<{
  anchorX?: "start" | "end";
  anchorY?: "start" | "end";
  /** `height` leaves width to the parent — a full-width block that only grows down. */
  axis?: "both" | "height" | "width";
  /** Which axis leads. Named axis waits out the other, so the box squares up in
      two beats rather than one diagonal slide. */
  order?: "both" | "height" | "width";
  /** Renders the slot of this name. Its literal type is what constrains them. */
  case?: T;
}>();

defineSlots<Record<T, () => unknown> & { default?: () => unknown }>();

const emit = defineEmits<{
  resize: [{ width: number; height: number }];
  "resize:end": [{ width: number; height: number }];
}>();

const rootEl = useTemplateRef<HTMLElement>("rootEl");
const innerEl = useTemplateRef<HTMLElement>("innerEl");
const locked = ref<{ width: number; height: number }>();
const animated = ref(false);

let firstFire = true;
let settleTimer: ReturnType<typeof setTimeout> | undefined;
const SETTLE_MS = 50;

const observed = computed(() => innerEl.value);

// Probed in one frame so the slot can stay stretched, and paint the morph itself.
function measure(): { width: number; height: number } | undefined {
  const inner = innerEl.value;
  const root = rootEl.value;
  if (!inner || !root) return;

  const previous = inner.style.cssText;
  // Width is the parent's here, and max-content would measure prose unwrapped.
  if (axis !== "height") inner.style.width = "max-content";
  inner.style.height = "max-content";
  const { width, height } = inner.getBoundingClientRect();
  inner.style.cssText = previous;

  // Never lock to empty — an out-in swap empties the slot for a frame.
  if (width === 0 && height === 0) return;

  // Border-box lock, so a box styled as the pill can't clip what it measured.
  const s = getComputedStyle(root);
  const px = (value: string): number => parseFloat(value) || 0;
  return {
    width:
      width +
      px(s.paddingLeft) +
      px(s.paddingRight) +
      px(s.borderLeftWidth) +
      px(s.borderRightWidth),
    height:
      height +
      px(s.paddingTop) +
      px(s.paddingBottom) +
      px(s.borderTopWidth) +
      px(s.borderBottomWidth),
  };
}

let queuedLock = 0;
let pendingLock: { width: number; height: number } | undefined;

// rAF: a sync write here resizes rootEl, which a caller may itself be observing as an ancestor.
function lockFromMeasure(size: { width: number; height: number }) {
  const target = pendingLock ?? locked.value;
  if (target?.width === size.width && target?.height === size.height) return;
  emit("resize", size);
  pendingLock = size;
  cancelAnimationFrame(queuedLock);
  queuedLock = requestAnimationFrame(() => {
    locked.value = size;
    pendingLock = undefined;
    if (firstFire) {
      firstFire = false;
      requestAnimationFrame(() => (animated.value = true));
    }
  });

  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => emit("resize:end", size), SETTLE_MS);
}

useResizeObserver(observed, ([entry]) => {
  if (!entry) return;
  const size = measure();
  if (size) lockFromMeasure(size);
});

// The slot is stretched to us, so it never resizes on its own — a content edit is
// only visible as a mutation.
let mutations: MutationObserver | undefined;

onMounted(() => {
  if (!innerEl.value) return;
  mutations = new MutationObserver(() => {
    const size = measure();
    if (size) lockFromMeasure(size);
  });
  mutations.observe(innerEl.value, {
    characterData: true,
    childList: true,
    subtree: true,
  });
});

onBeforeUnmount(() => {
  clearTimeout(settleTimer);
  cancelAnimationFrame(queuedLock);
  mutations?.disconnect();
});

const rootStyle = computed(() => {
  if (!locked.value) return undefined;
  const height = `${locked.value.height}px`;
  const width = `${locked.value.width}px`;

  if (axis === "height") return { height };
  if (axis === "width") return { width };
  return { width, height };
});

function onAfterLeave() {
  const size = measure();
  if (size) lockFromMeasure(size);
}
</script>

<template>
  <div
    ref="rootEl"
    :data-anchor-x="anchorX"
    :data-anchor-y="anchorY"
    :data-animated="animated"
    :data-axis="axis"
    :data-order="order"
    :style="rootStyle"
    class="responsive-box relative overflow-hidden"
  >
    <div ref="innerEl" class="responsive-box-inner relative">
      <Transition name="ui-responsive-box-fade" @after-leave="onAfterLeave">
        <slot v-if="activeCase" :name="activeCase" />
        <slot v-else />
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.responsive-box {
  @apply flex;
  border-radius: inherit;

  /* Anchor to the gravity corner so content doesn't drift while the box is oversized mid-tween. */
  &[data-anchor-x="end"] {
    @apply justify-end;

    --responsive-box-justify: flex-end;
  }
  &[data-anchor-x="start"] {
    @apply justify-start;

    --responsive-box-justify: flex-start;
  }
  &[data-anchor-y="end"] {
    @apply items-end;
  }
  &[data-anchor-y="start"] {
    @apply items-start;
  }
  &[data-animated="true"] {
    @apply transition-[width,height] duration-(--duration-base) ease-out;

    &[data-order="width"] {
      transition:
        width var(--duration-base) var(--ease-out),
        height var(--duration-base) var(--ease-out) var(--duration-base);
    }
    &[data-order="height"] {
      transition:
        height var(--duration-base) var(--ease-out),
        width var(--duration-base) var(--ease-out) var(--duration-base);
    }
  }

  /* Column, so the cross axis stretches the slot to us without selecting it —
     :slotted can't, and that stretch is what lets a styled child paint the tween.
     min-w-max is the floor that stops content re-wrapping mid-grow. */
  .responsive-box-inner {
    @apply flex h-max w-full min-w-max shrink-0 flex-col;
  }

  &[data-axis="height"] {
    @apply w-full;

    /* No width tween to protect here, so the anti-rewrap floor would only stop
       the box from ever shrinking — and defeat `truncate` further down. */
    .responsive-box-inner {
      @apply w-full min-w-0;
    }
  }
  &[data-axis="width"] {
    @apply h-full;

    .responsive-box-inner {
      @apply h-full;
    }
  }
}

/* daisyUI's `width: fit-content` outranks the column stretch, so a badge snapped to
   its new size before the shrinking clip reached it; the leaver keeps its own.
   Re-anchoring is part of the stretch: a centred label would slide as the box narrows. */
[data-axis="both"]
  :deep(.responsive-box-inner > *:not(.ui-responsive-box-fade-leave-active)),
[data-axis="width"]
  :deep(.responsive-box-inner > *:not(.ui-responsive-box-fade-leave-active)) {
  min-width: 100%;
  justify-content: var(--responsive-box-justify);
}

/* Pinned, never inset:0 — inset stretches the leaver to the inner, which has
   already collapsed to the incoming content, so a shrink leaves the clip nothing
   to eat and reads as instant. Keeping its own size is what makes shrink visible. */
:deep(.ui-responsive-box-fade-leave-active) {
  position: absolute;
  top: 0;
  left: 0;
  width: max-content;
  height: max-content;
  overflow: hidden;
  pointer-events: none;
  transition: opacity var(--duration-base) var(--ease-out);
}

[data-anchor-x="end"] :deep(.ui-responsive-box-fade-leave-active) {
  right: 0;
  left: auto;
}

[data-anchor-y="end"] :deep(.ui-responsive-box-fade-leave-active) {
  top: auto;
  bottom: 0;
}

:deep(.ui-responsive-box-fade-enter-active) {
  transition: opacity var(--duration-base) var(--ease-out);
}

:deep(.ui-responsive-box-fade-enter-from),
:deep(.ui-responsive-box-fade-leave-to) {
  opacity: 0;
}
</style>
