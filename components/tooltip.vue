<script lang="ts" setup>
import {
  cloneVNode,
  computed,
  nextTick,
  onBeforeUnmount,
  ref,
  shallowRef,
  useId,
  useSlots,
  useTemplateRef,
  watch,
  type VNode,
} from "vue";

import { place, type Side } from "../utils/place";

const {
  delay = 400,
  id: given,
  kbd,
  label,
  open = undefined,
  side = "top",
} = defineProps<{
  delay?: number;
  id?: string;
  kbd?: string;
  label: string;
  open?: boolean;
  side?: Side;
}>();

const GAP = 6;

const slots = useSlots();
const id = given ?? useId();
const wrap = useTemplateRef<HTMLSpanElement>("wrap");
const bubble = useTemplateRef<HTMLSpanElement>("bubble");
const hovered = ref(false);
const pressed = ref(false);
const spot = ref<{ left: number; top: number; side: Side }>();
// What fills the screen hides everything outside it, so there the hint is drawn inside it.
const home = shallowRef<Element | string>("body");
const shown = computed(() => open ?? (hovered.value && !pressed.value));
let timer: ReturnType<typeof setTimeout> | undefined;

const show = (now: boolean): void => {
  clearTimeout(timer);
  if (now) hovered.value = true;
  else timer = setTimeout(() => (hovered.value = true), delay);
};

const hide = (): void => {
  clearTimeout(timer);
  hovered.value = false;
};

const leave = (): void => {
  hide();
  pressed.value = false;
};

// A press hands the control to whatever it opens, so the hint stays away until the pointer or the focus leaves.
const press = (): void => {
  hide();
  pressed.value = true;
};

const onKey = (event: KeyboardEvent): void => {
  if (event.key === "Escape") hide();
  if (event.key === "Enter" || event.key === " ") press();
};

const onScroll = (event: Event): void => {
  if (event.target instanceof Node && wrap.value && event.target.contains(wrap.value)) hide();
};

const measure = (): void => {
  const anchor = wrap.value?.getBoundingClientRect();
  const card = bubble.value;
  if (!anchor || !card) return;
  spot.value = place({
    anchor,
    panel: { width: card.offsetWidth, height: card.offsetHeight },
    side,
    align: "center",
    gap: GAP,
  });
};

watch(
  shown,
  async (isShown) => {
    spot.value = undefined;
    window.removeEventListener("scroll", onScroll, true);
    if (!isShown) return;
    home.value = document.fullscreenElement ?? "body";
    await nextTick();
    measure();
    window.addEventListener("scroll", onScroll, true);
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  clearTimeout(timer);
  window.removeEventListener("scroll", onScroll, true);
});

// Called from the template, so the control renders again with the tooltip and reads its slot fresh, where a component of its own would keep its first marks.
const control = (): VNode | undefined => {
  const [node] = slots.default?.() ?? [];
  return node && cloneVNode(node, { "aria-describedby": shown.value ? id : undefined });
};
</script>

<template>
  <span
    ref="wrap"
    class="ink-tip"
    @blur.capture="leave"
    @focus.capture="show(true)"
    @keydown="onKey"
    @mouseenter="show(false)"
    @mouseleave="leave"
    @pointerdown="press"
  >
    <component :is="control()" />
    <Teleport :to="home">
      <span
        v-if="shown"
        :id="id"
        ref="bubble"
        :data-side="spot?.side ?? side"
        :style="spot ? { left: `${spot.left}px`, top: `${spot.top}px` } : { opacity: 0 }"
        class="ink-tip__bubble ink-float"
        role="tooltip"
      >
        {{ label }}
        <kbd v-if="kbd" class="ink-kbd">{{ kbd }}</kbd>
      </span>
    </Teleport>
  </span>
</template>

<style scoped>
.ink-tip {
  position: relative;
  display: inline-flex;
}
.ink-tip__bubble {
  position: fixed;
  z-index: 60;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: max-content;
  max-width: min(320px, calc(100vw - 16px));
  box-sizing: border-box;
  padding: 6px var(--space-3);
  border-radius: var(--radius-lg);
  color: var(--ink);
  font-size: 13px;
  line-height: 18px;
  font-weight: 400;
  pointer-events: none;
}
</style>
