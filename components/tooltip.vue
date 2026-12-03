<script lang="ts" setup>
import { cloneVNode, computed, onBeforeUnmount, ref, useId, useSlots, type VNode } from "vue";

const {
  delay = 400,
  id: given,
  kbd,
  label,
  open = undefined,
  side = "top",
} = defineProps<{
  delay?: number;
  id?: string;
  kbd?: string;
  label: string;
  open?: boolean;
  side?: "bottom" | "top";
}>();

const slots = useSlots();
const id = given ?? useId();
const hovered = ref(false);
const shown = computed(() => open ?? hovered.value);
let timer: ReturnType<typeof setTimeout> | undefined;

const show = (now: boolean): void => {
  clearTimeout(timer);
  if (now) hovered.value = true;
  else timer = setTimeout(() => (hovered.value = true), delay);
};

const hide = (): void => {
  clearTimeout(timer);
  hovered.value = false;
};

onBeforeUnmount(() => clearTimeout(timer));

const Control = (): VNode | undefined => {
  const [node] = slots.default?.() ?? [];
  return node ? cloneVNode(node, { "aria-describedby": shown.value ? id : undefined }) : undefined;
};
</script>

<template>
  <span
    class="ink-tip"
    @blur.capture="hide"
    @focus.capture="show(true)"
    @keydown.escape="hide"
    @mouseenter="show(false)"
    @mouseleave="hide"
  >
    <Control />
    <span v-if="shown" :id="id" :class="`ink-tip__bubble--${side}`" class="ink-tip__bubble" role="tooltip">
      {{ label }}
      <kbd v-if="kbd" class="ink-kbd">{{ kbd }}</kbd>
    </span>
  </span>
</template>
