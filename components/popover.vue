<script lang="ts" setup>
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { animate, MOTION_DURATION, MOTION_EASE, popIn, prefersReducedMotion } from "../utils/motion";
import { useShortcuts } from "../composables/useShortcuts";
import { Layer } from "../types/keys";

type Placement = "top" | "bottom" | "left" | "right";

const props = defineProps<{
  width?: string;
  placement?: Placement;
  offset?: number;
  estimatedHeight?: number;
}>();

const triggerRef = useTemplateRef<HTMLElement>("triggerRef");
const panelRef = useTemplateRef<HTMLElement>("panelRef");
const open = ref(false);
const pos = ref({ left: 0, top: 0 });
// Prop is the preferred side only; collision logic reassigns per open.
// eslint-disable-next-line vue/no-setup-props-reactivity-loss
const placement = ref<Placement>(props.placement ?? "right");

const GAP = props.offset ?? 8;
const CARD_W = 240;
const CARD_H = props.estimatedHeight ?? 220;

function fits(p: Placement, r: DOMRect, vw: number, vh: number): boolean {
  const hw = CARD_W / 2;
  const hh = CARD_H / 2;
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  switch (p) {
    case "top":
      return r.top >= CARD_H + GAP && cx - hw >= GAP && cx + hw <= vw - GAP;
    case "bottom":
      return (
        vh - r.bottom >= CARD_H + GAP && cx - hw >= GAP && cx + hw <= vw - GAP
      );
    case "left":
      return r.left >= CARD_W + GAP && cy - hh >= GAP && cy + hh <= vh - GAP;
    case "right":
      return (
        vw - r.right >= CARD_W + GAP && cy - hh >= GAP && cy + hh <= vh - GAP
      );
  }
}

function updatePosition() {
  if (!triggerRef.value) return;
  const r = triggerRef.value.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const preferred = props.placement ?? "right";
  const order: Placement[] = [
    preferred,
    ...(["right", "top", "bottom", "left"] as Placement[]).filter(
      (p) => p !== preferred,
    ),
  ];
  placement.value = order.find((p) => fits(p, r, vw, vh)) ?? preferred;

  const p = placement.value;
  let top: number;
  let left: number;

  if (p === "top") {
    top = r.top - GAP;
    left = r.left + r.width / 2;
  } else if (p === "bottom") {
    top = r.bottom + GAP;
    left = r.left + r.width / 2;
  } else if (p === "left") {
    top = r.top + r.height / 2;
    left = r.left - GAP;
  } else {
    top = r.top + r.height / 2;
    left = r.right + GAP;
  }

  const actualH = panelRef.value?.offsetHeight ?? CARD_H;
  const actualW = panelRef.value?.offsetWidth ?? CARD_W;

  if (p === "left" || p === "right") {
    const halfH = actualH / 2;
    const minTop = GAP + halfH;
    const maxTop = vh - GAP - halfH;
    if (maxTop >= minTop) {
      top = Math.min(Math.max(top, minTop), maxTop);
    }
  } else {
    const halfW = actualW / 2;
    const minLeft = GAP + halfW;
    const maxLeft = vw - GAP - halfW;
    if (maxLeft >= minLeft) {
      left = Math.min(Math.max(left, minLeft), maxLeft);
    }
  }

  pos.value = { left, top };
}

let rafId: number | null = null;
let lastRectKey = "";

function rectKey(r: DOMRect): string {
  return `${r.left.toFixed(1)}|${r.top.toFixed(1)}|${r.width.toFixed(1)}|${r.height.toFixed(1)}`;
}

function trackTrigger() {
  if (!open.value || !triggerRef.value) {
    rafId = null;
    return;
  }
  const r = triggerRef.value.getBoundingClientRect();
  const key = rectKey(r);
  if (key !== lastRectKey) {
    lastRectKey = key;
    updatePosition();
  }
  rafId = requestAnimationFrame(trackTrigger);
}

function startTracking() {
  lastRectKey = triggerRef.value
    ? rectKey(triggerRef.value.getBoundingClientRect())
    : "";
  if (rafId == null) rafId = requestAnimationFrame(trackTrigger);
}

function stopTracking() {
  if (rafId != null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function toggle() {
  if (open.value) close();
  else show();
}

function show() {
  open.value = true;
  void nextTick(() => {
    updatePosition();
    startTracking();
  });
}

function close() {
  if (!open.value) return;
  open.value = false;
  stopTracking();
}

function onDocumentClick(e: MouseEvent) {
  if (!open.value) return;
  const target = e.target as Node | null;
  if (!target) return;
  if (triggerRef.value?.contains(target)) return;
  if (panelRef.value?.contains(target)) return;
  close();
}

function onScroll() {
  if (open.value) updatePosition();
}

useShortcuts({}, { dismiss: close, layer: Layer.Overlay, when: open });

onMounted(() => {
  document.addEventListener("click", onDocumentClick, true);
  window.addEventListener("scroll", onScroll, true);
  window.addEventListener("resize", onScroll);
});

onBeforeUnmount(() => {
  stopTracking();
  document.removeEventListener("click", onDocumentClick, true);
  window.removeEventListener("scroll", onScroll, true);
  window.removeEventListener("resize", onScroll);
});

defineExpose({ close, open: show, toggle });

function onEnter(el: Element, done: () => void) {
  const a = popIn(el as HTMLElement, { duration: MOTION_DURATION.fast });
  if (!a) {
    done();
    return;
  }
  void a.then(() => done());
}

function onLeave(el: Element, done: () => void) {
  const panel = el as HTMLElement;
  if (prefersReducedMotion()) {
    panel.style.opacity = "0";
    done();
    return;
  }
  void animate(panel, {
    duration: MOTION_DURATION.press,
    ease: MOTION_EASE.out,
    opacity: 0,
    scale: 0.96,
  }).then(() => done());
}
</script>

<template>
  <!-- Hugs its slot: as a flex item, w-full made the trigger claim the whole row and
       starved its siblings, which is what collapsed the board's task text to one word a line. -->
  <div ref="triggerRef" class="inline-flex" @click.stop="toggle">
    <slot :open="open" name="trigger" />
  </div>

  <Teleport to="body">
    <Transition :css="false" @enter="onEnter" @leave="onLeave">
      <div
        v-if="open"
        ref="panelRef"
        :data-placement="placement"
        :style="{
          top: `${pos.top}px`,
          left: `${pos.left}px`,
        }"
        class="fixed z-50"
      >
        <!-- `width` is a consumer-supplied utility, so it stays a class. -->
        <div :class="props.width ?? 'w-64'" class="popover-panel">
          <slot :close="close" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.popover-panel {
  @apply border-border bg-raised rounded-xl border shadow-lg;
}

/* Pull the panel off the anchor point, and scale from the trigger edge rather
   than the center — core design-philosophy rule. */
[data-placement="bottom"] {
  @apply origin-top -translate-x-1/2;
}
[data-placement="left"] {
  @apply origin-right -translate-x-full -translate-y-1/2;
}
[data-placement="right"] {
  @apply origin-left -translate-y-1/2;
}
[data-placement="top"] {
  @apply origin-bottom -translate-x-1/2 -translate-y-full;
}
</style>
