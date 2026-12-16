<script lang="ts" setup>
import { onBeforeUnmount, ref, useTemplateRef, watch } from "vue";

import { useScrollEdge } from "../utils/scroll-edge";

const { dim, stack = false } = defineProps<{ dim?: 2 | 3 | 4 | 5; stack?: boolean }>();

const FLOOR_EM = 9;

const scroller = useTemplateRef<HTMLDivElement>("scroller");
const grid = useTemplateRef<HTMLTableElement>("grid");
const strut = useTemplateRef<HTMLTableSectionElement>("strut");
const { end, start } = useScrollEdge(scroller, "x");
const floors = ref<number[]>([]);
let changed: MutationObserver | undefined;

// A column gives up width down to 9em of the table's text, never of a head cell's small mono type, or its own whole width when that is less, read once per change of the cells with the grid at its whole width for one synchronous read.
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

<style scoped>
.ink-table {
  max-width: 100%;
}
/* Contained inline, so a wide table scrolls inside its box and never widens the boxes that hold it. */
.ink-table__scroll {
  overflow-x: auto;
  contain: inline-size;
}
.ink-table__grid {
  width: 100%;
  border-collapse: collapse;
  font: inherit;
  color: var(--ink);
}
/* Each column grows to 20em and shrinks to the floor in the strut row; the table scrolls only when the floors do not fit. */
.ink-table__grid :deep(th),
.ink-table__grid :deep(td) {
  max-width: 20em;
  padding: var(--space-4) var(--space-4) var(--space-4) 0;
  font-weight: 400;
  text-align: left;
  vertical-align: top;
  overflow-wrap: normal;
  word-break: normal;
}
.ink-table__grid :deep(:is(th, td):last-child) {
  padding-right: 0;
}
.ink-table__grid :deep(thead th) {
  padding-top: 0;
  padding-bottom: var(--space-3);
  vertical-align: bottom;
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-tertiary);
}
.ink-table__grid :deep(tbody :is(th, td)) {
  border-top: 1px solid var(--line);
}
.ink-table__grid :deep(tbody tr > :first-child) {
  font-weight: 500;
}
.ink-table__grid[data-measuring] {
  width: max-content;
}
.ink-table__grid[data-measuring] .ink-table__floor {
  display: none;
}
.ink-table__grid .ink-table__floor :deep(td) {
  height: 0;
  padding: 0;
  border: 0;
}
.ink-table[data-dim="2"] :deep(tbody :is(th, td):nth-child(2)),
.ink-table[data-dim="3"] :deep(tbody :is(th, td):nth-child(3)),
.ink-table[data-dim="4"] :deep(tbody :is(th, td):nth-child(4)),
.ink-table[data-dim="5"] :deep(tbody :is(th, td):nth-child(5)) {
  color: var(--ink-secondary);
}
.ink-table[data-stack] {
  container: ink-table / inline-size;
}
@container ink-table (max-width: 639px) {
  .ink-table__grid :deep(thead) {
    display: none;
  }
  .ink-table__grid :deep(tbody :is(th, td)) {
    max-width: none;
  }
  .ink-table__grid .ink-table__floor {
    display: none;
  }
  .ink-table__grid,
  .ink-table__grid :deep(tbody),
  .ink-table__grid :deep(tr),
  .ink-table__grid :deep(tbody :is(th, td)) {
    display: block;
  }
  .ink-table__grid :deep(tbody tr) {
    padding: 14px 0;
    border-top: 1px solid var(--line);
  }
  .ink-table__grid :deep(tbody :is(th, td)) {
    padding: 2px 0;
    border-top: 0;
  }
  .ink-table__grid :deep(tbody td::before) {
    content: attr(data-label);
    display: inline-block;
    min-width: 84px;
    font-family: var(--font-mono);
    font-size: 11px;
    line-height: 14px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ink-tertiary);
  }
}
</style>
