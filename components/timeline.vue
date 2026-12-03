<script lang="ts" setup>
import { Agent } from "../utils/agent";

import Icon from "./icon.vue";

export interface TimelineItem {
  agent?: string;
  detail?: string;
  state?: Agent.State;
  time?: string;
  title: string;
}

const { items } = defineProps<{
  items: TimelineItem[];
}>();
</script>

<template>
  <ol class="ink-timeline">
    <li
      v-for="(item, index) in items"
      :key="index"
      :class="`ink-timeline__item--${item.state ?? 'done'}`"
      class="ink-timeline__item"
    >
      <span class="ink-timeline__time">{{ item.time }}</span>
      <span aria-hidden="true" class="ink-timeline__mark">
        <Icon v-if="(item.state ?? 'done') === 'done'" :size="12" name="check" />
        <Icon v-else-if="item.state === 'error'" :size="12" name="x" />
      </span>
      <div class="ink-timeline__main">
        <div class="ink-timeline__title">
          <span v-if="item.agent" class="ink-timeline__agent">{{ item.agent }}</span>
          {{ item.title }}
          <span class="ink-sr">({{ Agent.LABEL[item.state ?? "done"] }})</span>
        </div>
        <div v-if="item.detail" class="ink-timeline__detail">{{ item.detail }}</div>
      </div>
    </li>
  </ol>
</template>
