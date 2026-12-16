<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, ref, useTemplateRef, watch } from "vue";

import Tooltip from "./tooltip.vue";

export interface Tab {
  attention?: boolean;
  count?: number;
  id: string;
  label: string;
}

const { label, tabs } = defineProps<{
  label?: string;
  tabs: Tab[];
}>();

const model = defineModel<string>();
const value = computed(() => model.value ?? tabs[0]?.id);
const list = useTemplateRef<HTMLDivElement>("list");
const cut = ref<string[]>([]);
let sized: ResizeObserver | undefined;

// A label past a tab's width ends on an ellipsis, and only a cut one shows its whole label in a Tooltip.
const measure = (): void => {
  const labels = [...(list.value?.querySelectorAll<HTMLElement>(".ink-tab__label") ?? [])];
  cut.value = labels.filter((one) => one.scrollWidth > one.clientWidth).map((one) => one.dataset.id ?? "");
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
  () => tabs.map((tab) => tab.label).join("\n"),
  () => void nextTick(measure),
);
onBeforeUnmount(() => sized?.disconnect());

const onKey = (event: KeyboardEvent, index: number): void => {
  const last = tabs.length - 1;
  const moves: Record<string, number> = {
    ArrowLeft: (index + last) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    End: last,
    Home: 0,
  };
  const next = moves[event.key] ?? -1;
  const tab = tabs[next];
  if (!tab) return;
  event.preventDefault();
  model.value = tab.id;
  list.value?.querySelectorAll<HTMLButtonElement>(".ink-tab")[next]?.focus();
};
</script>

<template>
  <div ref="list" :aria-label="label" class="ink-tabs" role="tablist">
    <Tooltip
      v-for="(tab, index) in tabs"
      :key="tab.id"
      :label="tab.label"
      :open="cut.includes(tab.id) ? undefined : false"
    >
      <button
        :aria-selected="tab.id === value"
        :tabindex="tab.id === value ? 0 : -1"
        class="ink-tab"
        role="tab"
        type="button"
        @click="model = tab.id"
        @keydown="onKey($event, index)"
      >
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
  </div>
</template>
