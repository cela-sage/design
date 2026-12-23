<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";

import type { Film } from "../film";

import { play } from "../film/play";
import Scene from "./scene.vue";

const {
  clock = "once",
  hold = 0,
  hurry = false,
  make,
  now,
  still,
} = defineProps<{
  clock?: "frame" | "loop" | "once";
  hold?: number;
  hurry?: boolean;
  make: (root: HTMLElement) => Film;
  now?: number;
  still?: number;
}>();

const emit = defineEmits<{ end: [] }>();

const FONTS_WAIT = 1000;

const scene = useTemplateRef<InstanceType<typeof Scene>>("scene");
const length = ref<number>();
let stop: (() => void) | undefined;
let isGone = false;

const fonts = async (): Promise<void> => {
  const style = getComputedStyle(document.documentElement);
  const families = ["--font-sans", "--font-mono"].map((name) => style.getPropertyValue(name));
  const loads = families.map((family) => document.fonts.load(`500 16px ${family}`));
  const late = new Promise((done) => setTimeout(done, FONTS_WAIT));
  await Promise.race([Promise.allSettled(loads), late]);
};

onMounted(async () => {
  await fonts();
  const root = scene.value?.root;
  if (!root || isGone) return;
  const playing = play(root, make);
  ({ stop } = playing);
  length.value = playing.length;
});
onBeforeUnmount(() => {
  isGone = true;
  stop?.();
});

defineExpose({ finish: () => scene.value?.finish(), replay: () => scene.value?.replay() });
</script>

<template>
  <Scene
    ref="scene"
    :clock="clock"
    :hurry="hurry"
    :length="(length ?? 8) + hold"
    :now="now"
    :still="still"
    :wait="!length"
    @end="emit('end')"
  >
    <slot />
  </Scene>
</template>
