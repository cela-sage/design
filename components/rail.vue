<script lang="ts" setup>
import type { IconName } from "../utils/icons";

import IconButton from "./icon-button.vue";
import Tooltip from "./tooltip.vue";

export interface RailItem {
  count?: number;
  current?: boolean;
  icon: IconName;
  id?: string;
  kbd?: string;
  label: string;
  pressed?: boolean;
}

const {
  bottom = [],
  items,
  label = "Views",
  side = "left",
} = defineProps<{
  bottom?: RailItem[];
  items: RailItem[];
  label?: string;
  side?: "left" | "right";
}>();

const emit = defineEmits<{ select: [item: RailItem] }>();
</script>

<template>
  <nav :aria-label="label" class="ink-rail">
    <template v-for="(group, index) in [items, bottom]" :key="index">
      <span v-if="index" class="ink-rail__gap" />
      <span v-for="item in group" :key="item.id ?? item.label" class="ink-rail__item">
        <Tooltip :kbd="item.kbd" :label="item.label" :side="side === 'left' ? 'right' : 'left'">
          <IconButton
            :current="item.current"
            :icon="item.icon"
            :label="item.label"
            :pressed="item.pressed"
            @click="emit('select', item)"
          />
        </Tooltip>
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
.ink-rail__gap {
  flex: 1;
}
</style>
