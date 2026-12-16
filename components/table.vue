<script lang="ts" setup>
import { onBeforeUnmount, ref, useTemplateRef, watch } from "vue";

import { useScrollEdge } from "../utils/scroll-edge";

const { dim, stack = false } = defineProps<{ dim?: 2 | 3 | 4 | 5; stack?: boolean }>();

const FLOOR_EM = 12;

const scroller = useTemplateRef<HTMLDivElement>("scroller");
const grid = useTemplateRef<HTMLTableElement>("grid");
const strut = useTemplateRef<HTMLTableSectionElement>("strut");
const { end, start } = useScrollEdge(scroller, "x");
const floors = ref<number[]>([]);
let changed: MutationObserver | undefined;

// A column gives up width down to 12em of the table's text, never of a head cell's small mono type, or its own whole width when that is less, read once per change of the cells with the grid at its whole width for one synchronous read.
const measure = (): void => {
  const table = grid.value;
  if (!table) return;
  const rows = [...table.rows].filter((row) => row.parentElement !== strut.value);
  const widest = rows.reduce<HTMLTableRowElement | undefined>(
    (best, row) => (row.cells.length > (best?.cells.length ?? 0) ? row : best),
    undefined,
  );
  if (!widest) return;
  table.dataset.measuring = "";
  const floor = FLOOR_EM * parseFloat(getComputedStyle(table).fontSize);
  const cells = [...widest.cells].map((cell) => {
    const style = getComputedStyle(cell);
    const pad = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    return Math.min(cell.getBoundingClientRect().width, floor + pad);
  });
  delete table.dataset.measuring;
  floors.value = cells.map((width) => Math.ceil(width));
};

watch(
  scroller,
  (box) => {
    changed?.disconnect();
    if (!box) return;
    changed = new MutationObserver((records) => {
      if (records.some((record) => !strut.value?.contains(record.target))) measure();
    });
    changed.observe(box, { characterData: true, childList: true, subtree: true });
    measure();
    void document.fonts?.ready.then(measure);
  },
  { flush: "post" },
);
onBeforeUnmount(() => changed?.disconnect());
</script>

<template>
  <div
    :data-dim="dim"
    :data-edge-end="end"
    :data-edge-start="start"
    :data-stack="stack || undefined"
    class="ink-table ink-scroll-edge-x"
  >
    <div ref="scroller" class="ink-table__scroll">
      <table ref="grid" class="ink-table__grid">
        <slot />
        <tbody ref="strut" aria-hidden="true" class="ink-table__floor" role="presentation">
          <tr>
            <td v-for="(width, at) in floors" :key="at" :style="{ minWidth: `${width}px` }" />
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
