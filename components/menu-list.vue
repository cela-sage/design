<script lang="ts" setup>
import { inject, nextTick, onBeforeUnmount, onMounted, useTemplateRef } from "vue";

import { PopoverScope } from "../utils/popover";
import { useScrollEdge } from "../utils/scroll-edge";

const {
  autofocus = true,
  flat = false,
  label,
  rows,
} = defineProps<{
  autofocus?: boolean;
  /** It stands in the box it is put in, with no card of its own, as it does inside a Popover. */
  flat?: boolean;
  label?: string;
  /** How many whole rows show before it scrolls; a half row more shows under them, cut through its text. */
  rows?: number;
}>();
const emit = defineEmits<{ point: [at: number] }>();

const ROW = '[role^="menuitem"]:not(:disabled):not([aria-disabled="true"])';

const list = useTemplateRef<HTMLDivElement>("list");
const scope = inject(PopoverScope, undefined);
const { end: edgeEnd, start: edgeStart } = useScrollEdge(list);

const reachable = (): HTMLElement[] => [...(list.value?.querySelectorAll<HTMLElement>(ROW) ?? [])];
let pointer = "";

const MOVES: Record<string, (at: number, total: number) => number> = {
  ArrowDown: (at, total) => (at + 1) % total,
  ArrowUp: (at, total) => (at < 0 ? total - 1 : (at - 1 + total) % total),
  End: (_, total) => total - 1,
  Home: () => 0,
};

const onKey = (event: KeyboardEvent): void => {
  if (event.key === "Tab") return scope?.close();
  const move = MOVES[event.key];
  const all = reachable();
  if (!move || !all.length) return;
  const isField = event.target instanceof HTMLInputElement;
  if (isField && (event.key === "Home" || event.key === "End")) return;
  event.preventDefault();
  event.stopPropagation();
  const at = all.findIndex((row) => row === document.activeElement);
  all[move(at, all.length)]?.focus();
};

// One row is raised, so the pointer takes it only when it really moves: the focus follows while the list holds it, and @point tells a list that keeps the focus elsewhere which row to raise.
const onPointer = (event: PointerEvent): void => {
  const at = `${event.clientX},${event.clientY}`;
  if (at === pointer) return;
  pointer = at;
  const row = event.target instanceof Element ? event.target.closest<HTMLElement>(ROW) : undefined;
  if (!row || !list.value) return;
  emit("point", [...list.value.querySelectorAll('[role^="menuitem"]')].indexOf(row));
  if (list.value.contains(document.activeElement) && row !== document.activeElement) row.focus({ preventScroll: true });
};

// rows counts the rows under a pick's head, so the list's height starts where its rows do.
const measureHead = (): void => {
  const box = list.value;
  const head = box?.querySelector<HTMLElement>(".ink-menu__head");
  if (!box) return;
  if (!head) {
    box.style.removeProperty("--ink-menu-top");
    return;
  }
  const top = head.getBoundingClientRect().bottom - box.getBoundingClientRect().top - box.clientTop;
  box.style.setProperty("--ink-menu-top", `${Math.round(top)}px`);
};

// A pick opens on its chosen row in the middle of the rows under its head, so a cut row shows at its foot.
const centreChosen = (): void => {
  const box = list.value;
  const row = box?.querySelector<HTMLElement>(`${ROW}[aria-checked="true"]`);
  const scroller = box && (box.scrollHeight > box.clientHeight ? box : box.closest<HTMLElement>(".ink-popover__body"));
  if (!box || !row || !scroller) return;
  const head = box.querySelector<HTMLElement>(".ink-menu__head")?.offsetHeight ?? 0;
  const at = row.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
  scroller.scrollTop = at - head - (scroller.clientHeight - head - row.offsetHeight) / 2;
  // Labels are shorter than rows, so the foot moves by under half a row to cut the row there through its text.
  const foot = scroller.getBoundingClientRect().bottom;
  const below = [...box.querySelectorAll<HTMLElement>('[role^="menuitem"]')].find(
    (one) => one.getBoundingClientRect().bottom > foot,
  );
  if (below) scroller.scrollTop += below.getBoundingClientRect().top + below.offsetHeight / 2 - foot;
};

const headWatch = new MutationObserver(measureHead);

onMounted(async () => {
  if (list.value) headWatch.observe(list.value, { childList: true, subtree: true });
  measureHead();
  await nextTick();
  centreChosen();
  if (!autofocus) return;
  const first = list.value?.querySelector<HTMLElement>(`input, ${ROW}[aria-checked="true"]`) ?? list.value;
  first?.focus({ preventScroll: true });
});

onBeforeUnmount(() => headWatch.disconnect());
</script>

<template>
  <div
    ref="list"
    :aria-label="label"
    :data-edge-end="edgeEnd"
    :data-edge-start="edgeStart"
    :data-rows="rows"
    :style="rows ? { '--ink-menu-rows': rows } : undefined"
    :class="{ 'ink-menu__list--flat': flat }"
    class="ink-menu__list ink-scroller"
    role="menu"
    tabindex="-1"
    @keydown="onKey"
    @pointermove="onPointer"
  >
    <slot />
  </div>
</template>
