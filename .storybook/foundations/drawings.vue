<script lang="ts" setup>
import { computed, ref } from "vue";

import tokens from "../../css/tokens.css?raw";
import arrow from "../../drawing/arrow.svg?raw";
import drawing from "../../drawing/drawing.css?raw";

import chart from "./drawings/chart.svg?raw";
import picture from "./drawings/picture.svg?raw";
import table from "./drawings/table.html?raw";
import widget from "./drawings/widget.html?raw";

const { theme } = defineProps<{ theme: string }>();

const FRAME = "body{margin:0;display:grid;gap:32px;background:var(--surface);padding:24px}";

const height = ref(0);
const doc = computed(
  () =>
    `<!doctype html><html data-theme="${theme}" style="--ink-who:var(--agent-orchid)"><style>${tokens}${drawing}${FRAME}</style><body>${arrow}${[picture, chart, widget, table].join("")}</body></html>`,
);

const fit = ({ target }: Event): void => {
  if (target instanceof HTMLIFrameElement) height.value = target.contentDocument?.documentElement.offsetHeight ?? 0;
};
</script>

<template>
  <iframe
    :srcdoc="doc"
    :style="{ border: 0, height: `${height}px`, width: '688px' }"
    title="A picture, a chart, a widget and a table"
    @load="fit"
  />
</template>
