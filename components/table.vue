<script lang="ts" setup>
import { useTemplateRef } from "vue";

import { useScrollEdge } from "../utils/scroll-edge";

const { dim, stack = false } = defineProps<{ dim?: 2 | 3 | 4 | 5; stack?: boolean }>();

const scroller = useTemplateRef<HTMLDivElement>("scroller");
const { end, start } = useScrollEdge(scroller, "x");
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
      <table class="ink-table__grid">
        <slot />
      </table>
    </div>
  </div>
</template>
