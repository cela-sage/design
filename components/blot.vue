<script lang="ts" setup>
import { computed, inject, onBeforeUnmount, onMounted, useTemplateRef } from "vue";

import { trace } from "../film/trace";
import { FLOW, shapeOf, UNITS } from "../flow";

const {
  at,
  cuts,
  for: time = 0.62,
  from,
  id,
  leave = "back",
  path,
  pen = 1,
  pour = false,
  turn = 0,
} = defineProps<{
  at?: number;
  cuts?: string;
  for?: number;
  from?: string;
  id: string;
  leave?: "back" | "shrink";
  path?: string;
  pen?: number;
  pour?: boolean;
  turn?: number;
}>();

const root = useTemplateRef<HTMLElement>("root");
const flow = inject(FLOW);
let remove: (() => void) | undefined;

const MIDDLE = UNITS / 2;
// The same outline the ink takes, so nobody sees one take over from the other.
const outline = computed(() => trace(shapeOf(path)));

onMounted(() => {
  const element = root.value;
  if (!element) return;
  remove = flow?.add(() => ({ at, cuts, element, for: time, from, id, isPoured: pour, leave, path, pen, turn }));
});
onBeforeUnmount(() => remove?.());
</script>

<template>
  <span ref="root" class="ink-blot">
    <slot>
      <svg :viewBox="`${-MIDDLE} ${-MIDDLE} ${UNITS} ${UNITS}`" aria-hidden="true">
        <g :transform="`rotate(${turn})`">
          <path :d="outline" fill="var(--ink)" />
          <path
            v-if="cuts"
            :d="cuts"
            :stroke-width="pen"
            :transform="`translate(${-MIDDLE} ${-MIDDLE})`"
            fill="none"
            stroke="var(--canvas)"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </g>
      </svg>
    </slot>
  </span>
</template>

<style scoped>
.ink-blot {
  display: inline-block;
  flex: none;
  line-height: 0;
  vertical-align: middle;
}
:where(.ink-blot:has(> svg)) {
  width: 32px;
}
.ink-blot > svg {
  width: 100%;
  overflow: visible;
}
/* Its ink is on the sheet, on its way here. */
.ink-blot[data-wet="true"] > * {
  opacity: 0;
}
</style>
