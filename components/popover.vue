<script lang="ts">
// A hover card yields to any popover that opens on a press, so a menu never opens over a card.
const hoverCards = new Set<() => void>();
</script>

<script lang="ts" setup>
import { inject, nextTick, onBeforeUnmount, provide, ref, useTemplateRef, watch } from "vue";

import { place, type Align, type Box, type Side } from "../utils/place";
import { PopoverScope } from "../utils/popover";
import { useScrollEdge } from "../utils/scroll-edge";

export interface PopoverPoint {
  x: number;
  y: number;
}

const {
  align = "start",
  anchor,
  at,
  block = false,
  delay = 400,
  gap = 4,
  hover = false,
  inline = false,
  label,
  side = "bottom",
} = defineProps<{
  align?: Align;
  /** An element it opens beside and follows in place of its trigger, such as the row a list's keys reach. */
  anchor?: HTMLElement;
  at?: PopoverPoint;
  block?: boolean;
  delay?: number;
  gap?: number;
  hover?: boolean;
  inline?: boolean;
  label?: string;
  side?: Side;
}>();

const open = defineModel<boolean>("open", { default: false });

const LEAVE_MS = 120;

const trigger = useTemplateRef<HTMLSpanElement>("trigger");
const panel = useTemplateRef<HTMLDivElement>("panel");
const { end: edgeEnd, start: edgeStart } = useScrollEdge(panel);
const spot = ref<{ left: number; top: number }>();
const placed = ref<Side>(side);
let frame = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
let seen = "";

const parent = inject(PopoverScope, undefined);
const nested = new Set<() => HTMLElement[]>();
const panels = (): HTMLElement[] => [...(panel.value ? [panel.value] : []), ...[...nested].flatMap((child) => child())];
const unnest = parent?.nest(panels);

const anchorOf = (): Box | undefined => {
  if (at) return { left: at.x, top: at.y, width: 0, height: 0 };
  const element = anchor ?? trigger.value;
  const box = inline ? element?.getClientRects()[0] : element?.getBoundingClientRect();
  return box && { left: box.left, top: box.top, width: box.width, height: box.height };
};

// A popover open from its first render may have no panel yet after one tick, so it looks again next frame.
const reposition = (): void => {
  const anchor = anchorOf();
  const card = panel.value;
  if (!anchor || !card) {
    frame = requestAnimationFrame(reposition);
    return;
  }
  const size = { width: card.offsetWidth, height: card.offsetHeight };
  const key = [anchor.left, anchor.top, anchor.width, anchor.height, size.width, size.height].join("|");
  if (key !== seen) {
    seen = key;
    const { left, top, side: landed } = place({ anchor, panel: size, side, align, gap });
    spot.value = { left, top };
    placed.value = landed;
  }
  frame = requestAnimationFrame(reposition);
};

const close = (): void => {
  open.value = false;
};

// A hover card is read, so a press on a button or a link in it means the reader is done with it.
const pressedIn = (event: MouseEvent): void => {
  if (event.target instanceof Element && event.target.closest("button, a")) close();
};

const lineage = [...(parent?.lineage ?? []), close];

const show = (): void => {
  open.value = true;
};

const toggle = (): void => {
  open.value = !open.value;
};

// A hover card lets a press through to what it wraps, and a press popover keeps its press from the row around it.
const onPress = (event: MouseEvent): void => {
  if (hover) return;
  event.stopPropagation();
  toggle();
};

const away = (event: PointerEvent): void => {
  const held = [trigger.value, anchor, ...panels()].filter((one) => one instanceof HTMLElement);
  if (event.composedPath().some((one) => one instanceof HTMLElement && held.includes(one))) return;
  close();
};

const onScroll = (event: Event): void => {
  const { target } = event;
  if (target instanceof Node && panels().some((one) => one.contains(target))) return;
  close();
};

const onKey = (event: KeyboardEvent): void => {
  if (event.key !== "Escape" || !open.value) return;
  event.stopPropagation();
  const wasInside = !!panel.value?.contains(document.activeElement);
  close();
  if (wasInside) trigger.value?.querySelector<HTMLElement>("button, a[href], [tabindex]")?.focus();
};

const enter = (): void => {
  clearTimeout(timer);
  if (!open.value) timer = setTimeout(show, delay);
};

const leave = (): void => {
  clearTimeout(timer);
  timer = setTimeout(close, LEAVE_MS);
};

const stopWatching = (): void => {
  cancelAnimationFrame(frame);
  document.removeEventListener("pointerdown", away, true);
  window.removeEventListener("blur", close);
  window.removeEventListener("resize", close);
  window.removeEventListener("scroll", onScroll, true);
};

watch(
  open,
  async (isOpen) => {
    stopWatching();
    hoverCards.delete(close);
    if (!isOpen) return;
    if (hover) hoverCards.add(close);
    else for (const card of hoverCards) if (!lineage.includes(card)) card();
    seen = "";
    spot.value = undefined;
    await nextTick();
    reposition();
    document.addEventListener("pointerdown", away, true);
    if (!at) return;
    window.addEventListener("blur", close);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", onScroll, true);
  },
  { immediate: true },
);

watch(
  () => [at, anchor],
  () => (seen = ""),
);

onBeforeUnmount(() => {
  unnest?.();
  hoverCards.delete(close);
  clearTimeout(timer);
  stopWatching();
});

provide(PopoverScope, {
  close,
  lineage,
  nest: (child) => {
    nested.add(child);
    return () => nested.delete(child);
  },
});

defineExpose({ close, open: show, toggle });
</script>

<template>
  <span
    v-if="$slots.trigger"
    ref="trigger"
    :class="{ 'ink-popover__trigger--block': block, 'ink-popover__trigger--inline': inline }"
    class="ink-popover__trigger"
    @click="onPress"
    @focusin="hover ? enter() : undefined"
    @focusout="hover ? leave() : undefined"
    @keydown="onKey"
    @mouseenter="hover ? enter() : undefined"
    @mouseleave="hover ? leave() : undefined"
  >
    <slot :open="open" name="trigger" />
  </span>
  <Teleport to="body">
    <div
      v-if="open"
      ref="panel"
      :aria-label="label"
      :data-edge-end="edgeEnd"
      :data-edge-start="edgeStart"
      :data-side="placed"
      :role="label ? 'dialog' : undefined"
      :style="spot ? { left: `${spot.left}px`, top: `${spot.top}px` } : { opacity: 0, pointerEvents: 'none' }"
      class="ink-popover ink-scroller"
      @click="hover ? pressedIn($event) : undefined"
      @contextmenu.prevent
      @keydown="onKey"
      @mouseenter="hover ? enter() : undefined"
      @mouseleave="hover ? leave() : undefined"
    >
      <slot :close="close" />
    </div>
  </Teleport>
</template>
