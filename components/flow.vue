<script lang="ts" setup>
import { onBeforeUnmount, onMounted, provide, useId, useTemplateRef } from "vue";

import { FLOW, openFlow, type Blot } from "../flow";

const sheet = useTemplateRef<HTMLElement>("sheet");
const name = `ink-flow-${useId()}`;
const blots = new Set<() => Blot>();
let stop: (() => void) | undefined;

provide(FLOW, {
  add: (read) => {
    blots.add(read);
    return () => blots.delete(read);
  },
});
onMounted(() => {
  if (sheet.value) stop = openFlow(sheet.value, blots);
});
onBeforeUnmount(() => stop?.());
</script>

<template>
  <div class="ink-flow">
    <slot />
    <div ref="sheet" :style="{ '--name': name }" aria-hidden="true" class="ink-flow__sheet" />
  </div>
</template>

<style scoped>
.ink-flow {
  position: relative;
}
.ink-flow__sheet {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}
</style>
