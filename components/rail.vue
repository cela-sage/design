<script lang="ts" setup>
import type { IconName } from "../utils/icons";

import IconButton from "./icon-button.vue";

export interface RailItem {
  count?: number;
  current?: boolean;
  icon: IconName;
  id?: string;
  label: string;
  pressed?: boolean;
}

const {
  bottom = [],
  items,
  label = "Views",
} = defineProps<{
  bottom?: RailItem[];
  items: RailItem[];
  label?: string;
}>();

const emit = defineEmits<{ select: [item: RailItem] }>();
</script>

<template>
  <nav :aria-label="label" class="ink-rail">
    <template v-for="(group, index) in [items, bottom]" :key="index">
      <span v-if="index" class="ink-rail__gap" />
      <span v-for="item in group" :key="item.id ?? item.label" class="ink-rail__item">
        <IconButton
          :current="item.current"
          :icon="item.icon"
          :label="item.label"
          :pressed="item.pressed"
          @click="emit('select', item)"
        />
        <span v-if="item.count" class="ink-rail__count">{{ item.count }}</span>
      </span>
    </template>
  </nav>
</template>
