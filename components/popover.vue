<script lang="ts">
// A hover card yields to any popover that opens on a press, so a menu never opens over a card.
const hoverCards = new Set<() => void>();
</script>

<script lang="ts" setup>
import { inject, nextTick, onBeforeUnmount, provide, ref, shallowRef, useTemplateRef, watch } from "vue";

import { Grow, type Growth, type Hold, type Seat } from "../utils/grow";
import { Layer } from "../utils/layer";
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
  beside = false,
  block = false,
  delay = 400,
  from,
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
  /** It stands next to its trigger instead of over it, for a question about what a press on the trigger does. */
  beside?: boolean;
  block?: boolean;
  delay?: number;
  /** A control elsewhere that it opens out of, in place of a trigger of its own, such as a button a bar already draws. */
  from?: HTMLElement;
  gap?: number;
  hover?: boolean;
  inline?: boolean;
  label?: string;
  side?: Side;
}>();

const open = defineModel<boolean>("open", { default: false });

const LEAVE_MS = 120;
const NEAR = 4;

const trigger = useTemplateRef<HTMLSpanElement>("trigger");
const panel = useTemplateRef<HTMLDivElement>("panel");
const body = useTemplateRef<HTMLDivElement>("body");
const mouth = useTemplateRef<HTMLDivElement>("mouth");
const { end: edgeEnd, start: edgeStart } = useScrollEdge(body);
const spot = ref<{ left: number; top: number }>();
const home = shallowRef<Element | string>("body");
const placed = ref<Side>(side);
const seat = ref<Seat>();
let frame = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
let seen = "";

const source = (): HTMLElement | undefined => from ?? trigger.value ?? undefined;

const drawTrigger = (): void => {
  const held = source();
  if (held && mouth.value) Grow.copy(held, mouth.value);
};
const redraw = new MutationObserver(drawTrigger);

const parent = inject(PopoverScope, undefined);
const nested = new Set<() => HTMLElement[]>();
const panels = (): HTMLElement[] => [...(panel.value ? [panel.value] : []), ...[...nested].flatMap((child) => child())];
const unnest = parent?.nest(panels);

const anchorOf = (): Box | undefined => {
  if (at) return { left: at.x, top: at.y, width: 0, height: 0 };
  const held = source();
  if (seat.value && held) return Grow.homeOf(held);
  const element = anchor ?? held;
  const box = inline ? element?.getClientRects()[0] : element?.getBoundingClientRect();
  return box && { left: box.left, top: box.top, width: box.width, height: box.height };
};

/** It opens over what was pressed and holds it, unless it stands beside something or at a point. */
const holdOf = (): Hold | undefined => {
  const isApart = beside || hover || inline || !!at || !!anchor || side === "left" || side === "right";
  const held = source();
  if (isApart || !held || !Grow.homeOf(held).width) return;
  return align === "end" ? "end" : "start";
};

// The refs of a panel are gone by the time it leaves, so its parts are read from the panel itself.
const growthOf = (card: HTMLElement, home: Box): Growth => ({
  body: card.querySelector<HTMLElement>(":scope > .ink-popover__body") ?? undefined,
  corner: { x: seat.value?.hold ?? "start", y: placed.value === "top" ? "end" : "start" },
  home,
  panel: card,
  trigger: seat.value && source(),
  twin: card.querySelector<HTMLElement>(":scope > .ink-popover__mouth > *") ?? undefined,
});

const settle = (box: Box, card: HTMLElement): void => {
  const isFirst = !spot.value;
  const { hold, x = 0, y = 0 } = seat.value ?? {};
  const {
    left,
    top,
    side: landed,
  } = place({
    align: hold ?? align,
    anchor: { ...box, left: box.left - x, width: box.width + x * 2 },
    gap: hold ? -box.height - y : gap,
    margin: hold ? NEAR : undefined,
    panel: { width: card.offsetWidth, height: card.offsetHeight },
    side,
  });
  spot.value = { left, top };
  placed.value = landed;
  if (isFirst && (hold || at)) void nextTick(() => Grow.open(growthOf(card, box)));
};

const reposition = (): void => {
  frame = requestAnimationFrame(reposition);
  const box = anchorOf();
  const card = panel.value;
  if (!box || !card || Grow.isGrowing(card)) return;
  const key = [box.left, box.top, box.width, box.height, card.offsetWidth, card.offsetHeight].join("|");
  if (key === seen) return;
  seen = key;
  settle(box, card);
};

// A popover open from its first render may have no panel yet after one tick, so it looks again next frame.
const arrive = async (): Promise<void> => {
  await nextTick();
  if (!open.value) return;
  const hold = holdOf();
  if (!panel.value) {
    frame = requestAnimationFrame(arrive);
    return;
  }
  const held = source();
  if (hold && held) {
    seat.value = Grow.seat(panel.value, held, hold);
    await nextTick();
    drawTrigger();
    redraw.observe(held, { characterData: true, childList: true, subtree: true });
  }
  reposition();
};

const leavePanel = async (card: Element, done: () => void): Promise<void> => {
  const box = anchorOf();
  if (card instanceof HTMLElement && box && (seat.value || at)) await Grow.close(growthOf(card, box));
  done();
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
  const held = [source(), anchor, ...panels()].filter((one) => one instanceof HTMLElement);
  if (event.composedPath().some((one) => one instanceof HTMLElement && held.includes(one))) return;
  close();
};

const onScroll = (event: Event): void => {
  const { target } = event;
  if (target instanceof Node && panels().some((one) => one.contains(target))) return;
  close();
};

const controlOf = (held?: HTMLElement): HTMLElement | undefined =>
  held?.matches("button") ? held : (held?.querySelector<HTMLElement>("button, a[href], [tabindex]") ?? undefined);

/** Folds back into its trigger, which takes the focus the panel held. */
const giveBack = (): void => {
  const wasInside = !!panel.value?.contains(document.activeElement);
  close();
  if (wasInside) controlOf(source())?.focus();
};

const onKey = (event: KeyboardEvent): void => {
  if (event.key !== "Escape" || !open.value) return;
  event.stopPropagation();
  giveBack();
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
  redraw.disconnect();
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
    home.value = Layer.homeOf(anchor ?? source());
    seen = "";
    spot.value = undefined;
    seat.value = undefined;
    void arrive();
    await nextTick();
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
  const held = seat.value && source();
  if (held) Grow.release(held);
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
  <Teleport :to="home">
    <Transition :css="false" @leave="leavePanel">
      <div
        v-if="open"
        ref="panel"
        :aria-label="label"
        :data-over="seat?.hold"
        :data-side="placed"
        :role="label ? 'dialog' : undefined"
        :style="[
          spot ? { left: `${spot.left}px`, top: `${spot.top}px` } : { opacity: 0, pointerEvents: 'none' },
          seat && {
            '--ink-seat-room': `${seat.room}px`,
            '--ink-seat-width': `${seat.width}px`,
            '--ink-seat-x': `${seat.x}px`,
            '--ink-seat-y': `${seat.y}px`,
          },
        ]"
        class="ink-popover ink-float"
        @click="hover ? pressedIn($event) : undefined"
        @contextmenu.prevent
        @keydown="onKey"
        @mouseenter="hover ? enter() : undefined"
        @mouseleave="hover ? leave() : undefined"
      >
        <div
          v-if="seat"
          ref="mouth"
          aria-hidden="true"
          class="ink-popover__mouth"
          @click="giveBack"
          @mousedown.prevent
        />
        <div ref="body" :data-edge-end="edgeEnd" :data-edge-start="edgeStart" class="ink-popover__body ink-scroller">
          <slot :close="close" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
