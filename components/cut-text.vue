<script lang="ts" setup>
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";
import Tooltip from "./tooltip.vue";

const { text } = defineProps<{ text: string }>();

const line = useTemplateRef<HTMLElement>("line");
const isCut = ref(false);
let watcher: ResizeObserver | undefined;

// The line ends on Ink's ellipsis when its box is narrower than its words, and only then does its Tooltip show the whole text.
const measure = (): void => {
  const el = line.value;
  isCut.value = !!el && el.scrollWidth > el.clientWidth;
};

onMounted(() => {
  measure();
  watcher = new ResizeObserver(measure);
  if (line.value) watcher.observe(line.value);
});

onBeforeUnmount(() => watcher?.disconnect());

watch(
  () => text,
  () => void nextTick(measure),
);
</script>

<template>
  <Tooltip class="ink-cut" :label="text" :open="isCut ? undefined : false">
    <span ref="line" class="ink-cut__line">{{ text }}</span>
  </Tooltip>
</template>

<style scoped>
.ink-cut {
  min-width: 0;
  max-width: 100%;
}
.ink-cut__line {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
