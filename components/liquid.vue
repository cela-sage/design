<script lang="ts" setup>
import { onBeforeUnmount, onMounted, provide, useTemplateRef } from "vue";

import type { Playing } from "../film/play";

import { openStage, type Film, type Ink } from "../film";
import { play } from "../film/play";
import { LIQUID, type Pouring } from "../utils/liquid";

const { goo = 20 } = defineProps<{ goo?: number }>();

const root = useTemplateRef<HTMLElement>("root");
const pourings = new Set<Pouring>();
let playing: Playing | undefined;

provide(LIQUID, {
  add: (pouring) => {
    pourings.add(pouring);
    playing?.redraw();
    return () => {
      pourings.delete(pouring);
      playing?.redraw();
    };
  },
  goo: () => goo,
});

const make = (sheet: HTMLElement): Film => {
  const stage = openStage(sheet);
  const runs = [...pourings].map((pouring) => pouring(stage));
  const render = (now: number): void => {
    const inks: Ink[] = [];
    for (const run of runs) run(now, inks);
    stage.pool(inks);
  };
  return { length: 0, render };
};

onMounted(() => {
  if (root.value) playing = play(root.value, make);
});
onBeforeUnmount(() => {
  playing?.stop();
  playing = undefined;
});
</script>

<template>
  <div ref="root" aria-hidden="true" class="ink-liquid"><slot /></div>
</template>
