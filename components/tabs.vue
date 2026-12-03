<script lang="ts" setup>
import { computed, useTemplateRef } from "vue";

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
const buttons = useTemplateRef<HTMLButtonElement[]>("buttons");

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
  buttons.value?.[next]?.focus();
};
</script>

<template>
  <div :aria-label="label" class="ink-tabs" role="tablist">
    <button
      v-for="(tab, index) in tabs"
      :key="tab.id"
      ref="buttons"
      :aria-selected="tab.id === value"
      :tabindex="tab.id === value ? 0 : -1"
      class="ink-tab"
      role="tab"
      type="button"
      @click="model = tab.id"
      @keydown="onKey($event, index)"
    >
      {{ tab.label }}
      <span
        v-if="typeof tab.count === 'number'"
        :class="{ 'ink-tab__count--needs': tab.attention }"
        class="ink-tab__count"
      >
        {{ tab.count }}
      </span>
    </button>
  </div>
</template>
