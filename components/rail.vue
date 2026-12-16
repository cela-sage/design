<script lang="ts" setup>
import type { IconName } from "../utils/icons";

import Badge from "./badge.vue";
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
        <Badge v-if="item.count" class="ink-rail__count">{{ item.count }}</Badge>
      </span>
    </template>
    <span v-if="$slots.foot" class="ink-rail__item"><slot name="foot" /></span>
  </nav>
</template>
