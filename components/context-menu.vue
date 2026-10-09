<script lang="ts" setup>
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { animate, MOTION_DURATION, MOTION_EASE, popIn, prefersReducedMotion } from "../utils/motion";
import { useShortcuts } from "../composables/useShortcuts";
import { Layer } from "../types/keys";

defineOptions({ inheritAttrs: false });
const { width = "w-56" } = defineProps<{ label?: string; width?: string }>();

const GAP = 8;

const panelEl = useTemplateRef<HTMLElement>("panelEl");
const shown = ref(false);
const pos = ref({ left: 0, top: 0 });
const flip = ref({ x: false, y: false });

let point = { x: 0, y: 0 };

function focusables(): HTMLElement[] {
  return [
    ...(panelEl.value?.querySelectorAll<HTMLElement>(
      "button:not(:disabled), a[href]",
    ) ?? []),
  ];
}

/* Anchored to a point rather than a trigger, so collision handling is a flip
   about the cursor: the menu opens back over the click instead of off-screen. */
function place(): void {
  const w = panelEl.value?.offsetWidth ?? 224;
  const h = panelEl.value?.offsetHeight ?? 200;
  const overflowX = point.x + w + GAP > window.innerWidth;
  const overflowY = point.y + h + GAP > window.innerHeight;
  flip.value = { x: overflowX, y: overflowY };
  pos.value = {
    left: overflowX ? Math.max(GAP, point.x - w) : point.x,
    top: overflowY ? Math.max(GAP, point.y - h) : point.y,
  };
}

function openAt(clientX: number, clientY: number): void {
  point = { x: clientX, y: clientY };
  // Re-anchor rather than stack when a second right-click lands while open.
  if (shown.value) {
    place();
    return;
  }
  shown.value = true;
  void nextTick(() => {
    place();
    // Arrow-key only — Tab must not land on (and highlight) the first row.
    for (const el of focusables()) el.tabIndex = -1;
    panelEl.value?.focus();
  });
}

function close(): void {
  if (!shown.value) return;
  shown.value = false;
}

function onPointerDown(event: PointerEvent): void {
  if (shown.value && !panelEl.value?.contains(event.target as Node)) close();
}

function moveFocus(step: number): boolean {
  const list = focusables();
  if (!list.length) return false;
  const at = list.indexOf(document.activeElement as HTMLElement);
  // Nothing highlighted yet (focus is on the panel): Down takes the first, Up the last.
  const next =
    at < 0
      ? step > 0
        ? 0
        : list.length - 1
      : (at + step + list.length) % list.length;
  list[next]?.focus();
  return true;
}

useShortcuts(
  {
    ArrowDown: () => moveFocus(1),
    ArrowUp: () => moveFocus(-1),
    // Tab leaves the menu — items stay out of the tab order (see openAt).
    Tab: close,
  },
  { dismiss: close, layer: Layer.Overlay, when: shown },
);

onMounted(() => {
  document.addEventListener("pointerdown", onPointerDown, true);
  window.addEventListener("blur", close);
  window.addEventListener("resize", close);
  window.addEventListener("scroll", close, true);
});

onBeforeUnmount(() => {
  document.removeEventListener("pointerdown", onPointerDown, true);
  window.removeEventListener("blur", close);
  window.removeEventListener("resize", close);
  window.removeEventListener("scroll", close, true);
});

defineExpose({ close, openAt });

function onEnter(el: Element, done: () => void): void {
  const anim = popIn(el as HTMLElement, { duration: MOTION_DURATION.fast });
  if (!anim) {
    done();
    return;
  }
  void anim.then(() => done());
}

function onLeave(el: Element, done: () => void): void {
  if (prefersReducedMotion()) {
    done();
    return;
  }
  void animate(el as HTMLElement, {
    duration: MOTION_DURATION.press,
    ease: MOTION_EASE.out,
    opacity: 0,
    scale: 0.96,
  }).then(() => done());
}
</script>

<template>
  <Teleport to="body">
    <Transition :css="false" @enter="onEnter" @leave="onLeave">
      <!-- The root is a Teleport, so attrs are forwarded by hand to the menu element. -->
      <div
        v-if="shown"
        v-bind="$attrs"
        ref="panelEl"
        :aria-label="label ?? 'Context menu'"
        :data-flip-x="flip.x"
        :data-flip-y="flip.y"
        :style="{ left: `${pos.left}px`, top: `${pos.top}px` }"
        class="context-menu"
        role="menu"
        tabindex="-1"
        @contextmenu.prevent
      >
        <div :class="width" class="context-menu-panel">
          <slot :close="close" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.context-menu {
  @apply fixed z-50 origin-top-left outline-none;

  /* Scale out of the corner the menu actually grew from, never the middle. */
  &[data-flip-x="true"] {
    @apply origin-top-right;
  }
  &[data-flip-y="true"] {
    @apply origin-bottom-left;
  }
  &[data-flip-x="true"][data-flip-y="true"] {
    @apply origin-bottom-right;
  }
}

.context-menu-panel {
  @apply border-border bg-raised flex flex-col gap-0.5 rounded-xl border p-1 shadow-lg;
}
</style>
