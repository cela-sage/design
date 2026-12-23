<script lang="ts" setup>
import { inject, onBeforeUnmount } from "vue";

import { pour, route, type Point } from "../film";
import { LIQUID } from "../utils/liquid";

const {
  at = 0,
  bend = 12,
  for: time = 0.6,
  path,
  size = 32,
  thick,
} = defineProps<{
  at?: number;
  bend?: number;
  for?: number;
  path: Point[];
  size?: number;
  thick?: number;
}>();

const remove = inject(LIQUID)?.add(
  ({ back }) =>
    pour(back, { radius: (thick ?? size / 2) / 2, route: route(path, bend), start: at, time, tip: size / 2 }).run,
);
onBeforeUnmount(() => remove?.());
</script>

<template><!-- Drawn by the Liquid around it. --></template>
