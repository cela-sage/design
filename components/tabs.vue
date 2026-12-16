<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, ref, useTemplateRef, watch } from "vue";

import Icon from "./icon.vue";
import Tooltip from "./tooltip.vue";

export interface Tab {
  attention?: boolean;
  count?: number;
  id: string;
  label: string;
  /** A step's state: done shows a check, and waiting cannot be picked yet. */
  state?: "done" | "waiting";
  /** A word on the tab in a Tooltip, such as how a waiting step becomes one that can be picked. */
  tip?: string;
}

const { label, tabs } = defineProps<{
  label?: string;
  tabs: Tab[];
}>();

const model = defineModel<string>();
const value = computed(() => model.value ?? tabs[0]?.id);
const isSteps = computed(() => tabs.some((tab) => tab.state));
const list = useTemplateRef<HTMLDivElement>("list");
const cut = ref<string[]>([]);
const wholes = ref<Record<string, number>>({});
let sized: ResizeObserver | undefined;

// A label past a tab's width ends on an ellipsis, and only a cut one shows its whole label in a Tooltip. A tab's whole width, padding and count included, goes to the CSS, which floors the tab at the smaller of 72px and it.
const measure = (): void => {
  const labels = [...(list.value?.querySelectorAll<HTMLElement>(".ink-tab__label") ?? [])];
  cut.value = labels.filter((one) => one.scrollWidth > one.clientWidth).map((one) => one.dataset.id ?? "");
  wholes.value = Object.fromEntries(
    labels.map((one) => [
      one.dataset.id ?? "",
      Math.ceil((one.parentElement?.offsetWidth ?? 0) - one.clientWidth + one.scrollWidth),
    ]),
  );
};

watch(
  list,
  (row) => {
    sized?.disconnect();
    if (!row) return;
    sized = new ResizeObserver(measure);
    sized.observe(row);
    measure();
  },
  { flush: "post" },
);
watch(
  () => tabs.map((tab) => `${tab.label} ${tab.count ?? ""}`).join("\n"),
  () => void nextTick(measure),
);
onBeforeUnmount(() => sized?.disconnect());

const tipOf = (tab: Tab): string => {
  if (!tab.tip) return tab.label;
  return cut.value.includes(tab.id) ? `${tab.label}. ${tab.tip}` : tab.tip;
};

const pick = (tab: Tab): void => {
  if (tab.state !== "waiting") model.value = tab.id;
};

// The arrows, Home and End move among the tabs that can be picked, so a waiting step is passed over.
const onKey = (event: KeyboardEvent, index: number): void => {
  const open = tabs.flatMap((tab, at) => (tab.state === "waiting" ? [] : [at]));
  const here = open.indexOf(index);
  const moves: Record<string, number | undefined> = {
    ArrowLeft: open[(here + open.length - 1) % open.length],
    ArrowRight: open[(here + 1) % open.length],
    End: open.at(-1),
    Home: open[0],
  };
  const next = moves[event.key];
  const tab = next === undefined ? undefined : tabs[next];
  if (next === undefined || !tab) return;
  event.preventDefault();
  model.value = tab.id;
  list.value?.querySelectorAll<HTMLButtonElement>(".ink-tab")[next]?.focus();
};
</script>

<template>
  <div ref="list" :aria-label="label" class="ink-tabs" role="tablist">
    <template v-for="(tab, index) in tabs" :key="tab.id">
      <span v-if="isSteps && index" aria-hidden="true" class="ink-tabs__sep" />
      <Tooltip
        :label="tipOf(tab)"
        :open="tab.tip || cut.includes(tab.id) ? undefined : false"
        :style="{ '--ink-tab-whole': wholes[tab.id] ? `${wholes[tab.id]}px` : undefined }"
      >
        <button
          :aria-disabled="tab.state === 'waiting' || undefined"
          :aria-selected="tab.id === value"
          :data-state="tab.state"
          :tabindex="tab.id === value ? 0 : -1"
          class="ink-tab"
          role="tab"
          type="button"
          @click="pick(tab)"
          @keydown="onKey($event, index)"
        >
          <span v-if="isSteps" aria-hidden="true" class="ink-tab__step">
            <Icon v-if="tab.state === 'done'" name="check" :size="12" />
            <template v-else>{{ index + 1 }}</template>
          </span>
          <span :data-id="tab.id" class="ink-tab__label">{{ tab.label }}</span>
          <span
            v-if="typeof tab.count === 'number'"
            :class="{ 'ink-tab__count--needs': tab.attention }"
            class="ink-tab__count"
          >
            {{ tab.count }}
          </span>
        </button>
      </Tooltip>
    </template>
  </div>
</template>

<style scoped>
.ink-tabs {
  display: flex;
  gap: 2px;
  overflow-x: auto;
}
.ink-tab {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: var(--control-sm);
  padding: 0 10px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--ink-secondary);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition:
    color var(--duration-quick) var(--ease-out),
    background-color var(--duration-quick) var(--ease-out);
}
.ink-tabs > :deep(.ink-tip) {
  flex: 0 1 auto;
  min-width: min(72px, var(--ink-tab-whole, 0px));
  max-width: 240px;
}
.ink-tabs > .ink-tip > .ink-tab {
  flex: 1 1 auto;
  min-width: 0;
}
.ink-tab__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ink-tab:hover {
  color: var(--ink);
}
.ink-tab:focus-visible {
  outline-offset: -2px;
}
.ink-tab[aria-selected="true"] {
  color: var(--ink);
  background: var(--ink-fill, var(--surface-raised));
}
.ink-tabs__sep {
  flex: none;
  align-self: center;
  width: 14px;
  height: 1px;
  background: var(--line-strong);
}
.ink-tab__step {
  box-sizing: border-box;
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-full);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ink-secondary);
}
.ink-tab[aria-selected="true"] .ink-tab__step {
  border-color: var(--invert);
  background: var(--invert);
  color: var(--on-invert);
}
.ink-tab[data-state="done"] {
  color: var(--ink);
}
.ink-tab[data-state="done"] .ink-tab__step {
  border-color: var(--ink);
  color: var(--ink);
}
.ink-tab[aria-disabled="true"] {
  cursor: default;
}
.ink-tab[aria-disabled="true"]:hover {
  color: var(--ink-secondary);
}
.ink-tab__count {
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
  font-weight: 500;
  color: var(--ink-tertiary);
  font-variant-numeric: tabular-nums;
}
.ink-tab__count--needs {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  box-sizing: border-box;
  padding: 0 4px;
  border-radius: var(--radius-full);
  background: var(--invert);
  color: var(--on-invert);
}
</style>
