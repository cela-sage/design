<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";

import { Clock } from "../utils/clock";

const {
  clock = "once",
  length = 8,
  now = 0,
  still,
} = defineProps<{
  clock?: "frame" | "loop" | "once";
  length?: number;
  now?: number;
  still?: number;
}>();

const emit = defineEmits<{ end: [] }>();

const root = useTemplateRef<HTMLElement>("root");
const take = ref(0);
let stop: (() => void) | undefined;

const start = (): void => {
  stop?.();
  stop = undefined;
  if (!root.value) return;
  if (clock === "frame") Clock.at(root.value, now);
  if (clock === "loop") stop = Clock.run(root.value, { length, loop: true });
};

const replay = (): void => {
  take.value += 1;
};

onMounted(start);
watch([() => clock, () => length, () => now, take], start, { flush: "post" });
onBeforeUnmount(() => stop?.());

const onAnimationEnd = (event: AnimationEvent): void => {
  if (clock === "once" && event.target === root.value) emit("end");
};

defineExpose({ replay });
</script>

<template>
  <div
    ref="root"
    :key="take"
    :data-clock="clock === 'once' ? undefined : 'frame'"
    :style="{ '--ink-length': length, '--ink-still': still }"
    class="ink-scene"
    @animationend="onAnimationEnd"
  >
    <slot />
  </div>
</template>
