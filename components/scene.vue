<script lang="ts" setup>
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from "vue";

import { Clock } from "../utils/clock";

const {
  clock = "once",
  hurry = false,
  length = 8,
  now = 0,
  still,
  wait = false,
} = defineProps<{
  clock?: "frame" | "loop" | "once";
  hurry?: boolean;
  length?: number;
  now?: number;
  still?: number;
  wait?: boolean;
}>();

const emit = defineEmits<{ end: [] }>();

const root = useTemplateRef<HTMLElement>("root");
let stop: (() => void) | undefined;

const start = (): void => {
  stop?.();
  stop = undefined;
  if (!root.value || wait) return;
  if (clock === "frame") Clock.at(root.value, now);
  if (clock === "loop") stop = Clock.run(root.value, { length, loop: true });
};

const replay = (): void => {
  if (root.value && clock === "once") Clock.seek(root.value, 0);
  else start();
};
const finish = (): void => {
  if (root.value && clock === "once") Clock.seek(root.value, length);
};

const SETTLED = 0.2;
const onPress = (): void => {
  if (!root.value || !hurry || clock !== "once") return;
  if (Clock.now(root.value) > SETTLED) Clock.hurry(root.value);
};

onMounted(() => {
  start();
  addEventListener("pointerdown", onPress);
  addEventListener("keydown", onPress);
});
watch([() => clock, () => length, () => now, () => wait], start, { flush: "post" });
onBeforeUnmount(() => {
  stop?.();
  removeEventListener("pointerdown", onPress);
  removeEventListener("keydown", onPress);
});

const onAnimationEnd = (event: AnimationEvent): void => {
  if (clock === "once" && event.target === root.value) emit("end");
};

defineExpose({ finish, replay, root });
</script>

<template>
  <div
    ref="root"
    :data-clock="clock"
    :data-wait="wait"
    :style="{ '--ink-length': length, '--ink-still': still }"
    class="ink-scene"
    @animationend="onAnimationEnd"
  >
    <slot />
  </div>
</template>
