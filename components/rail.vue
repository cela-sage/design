<script lang="ts" setup>
import type { IconName } from "../utils/icons";

import Badge from "./badge.vue";
import Icon from "./icon.vue";
import IconButton from "./icon-button.vue";
import Tooltip from "./tooltip.vue";

export interface RailItem {
  count?: number;
  current?: boolean;
  icon: IconName;
  id?: string;
  kbd?: string;
  label: string;
  needs?: number;
  pressed?: boolean;
}

const {
  bottom = [],
  items,
  label = "Views",
  named = false,
  side = "left",
} = defineProps<{
  bottom?: RailItem[];
  items: RailItem[];
  label?: string;
  named?: boolean;
  side?: "left" | "right";
}>();

const emit = defineEmits<{ select: [item: RailItem] }>();
</script>

<template>
  <nav :aria-label="label" class="ink-rail" :class="{ 'ink-rail--named': named }">
    <template v-for="(group, index) in [items, bottom]" :key="index">
      <span v-if="index" class="ink-rail__gap" />
      <span v-for="item in group" :key="item.id ?? item.label" class="ink-rail__item">
        <Tooltip :kbd="item.kbd" :label="item.label" :side="side === 'left' ? 'right' : 'left'">
          <button
            v-if="named"
            :aria-current="item.current ? 'page' : undefined"
            :aria-pressed="item.pressed"
            class="ink-rail__view"
            type="button"
            @click="emit('select', item)"
          >
            <Icon :name="item.icon" :size="20" />
            {{ item.label }}
          </button>
          <IconButton
            v-else
            :current="item.current"
            :icon="item.icon"
            :label="item.label"
            :pressed="item.pressed"
            @click="emit('select', item)"
          />
        </Tooltip>
        <Badge v-if="item.needs" class="ink-rail__needs" needs>{{ item.needs }}</Badge>
        <span v-if="item.count" class="ink-rail__count">{{ item.count }}</span>
      </span>
    </template>
    <span v-if="$slots.foot" class="ink-rail__item"><slot name="foot" /></span>
  </nav>
</template>

<style scoped>
.ink-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: var(--control-md);
  height: 100%;
  box-sizing: border-box;
  padding: var(--space-2) 0;
}
.ink-rail__item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.ink-rail__count {
  color: var(--ink-tertiary);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
}
.ink-rail__needs {
  position: absolute;
  top: 2px;
  left: 50%;
  margin-left: 4px;
  pointer-events: none;
}
.ink-rail--named {
  gap: var(--space-1);
  width: 68px;
}
.ink-rail--named .ink-rail__item {
  align-items: stretch;
  width: 100%;
}
.ink-rail__view {
  appearance: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  width: 100%;
  height: 52px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-lg);
  background: transparent;
  color: var(--ink-secondary);
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  transition:
    background-color var(--duration-quick) var(--ease-out),
    color var(--duration-quick) var(--ease-out);
}
.ink-rail__view:hover {
  background: color-mix(in srgb, var(--ink) 5%, transparent);
  color: var(--ink);
}
.ink-rail__view:is([aria-current="page"], [aria-pressed="true"]) {
  background: color-mix(in srgb, var(--ink) 10%, transparent);
  color: var(--ink);
}
.ink-rail__view:focus-visible {
  outline-offset: -2px;
}
.ink-rail__gap {
  flex: 1;
}
</style>
