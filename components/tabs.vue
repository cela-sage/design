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
        :label="tab.label"
        :open="cut.includes(tab.id) ? undefined : false"
        :style="{ '--ink-tab-whole': wholes[tab.id] ? `${wholes[tab.id]}px` : undefined }"
      >
        <button
          :aria-selected="tab.id === value"
          :data-state="tab.state"
          :disabled="tab.state === 'waiting'"
          :tabindex="tab.id === value ? 0 : -1"
          class="ink-tab"
          role="tab"
          type="button"
          @click="model = tab.id"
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
