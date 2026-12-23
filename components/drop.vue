<script lang="ts" setup>
import { inject, onBeforeUnmount } from "vue";

import { drop } from "../film";
import { LIQUID } from "../utils/liquid";

const {
  at = 0,
  for: time = 0.6,
  from,
  goo,
  leave = "back",
  out,
  outFor: outTime = 0.4,
  size = 32,
  x,
  y,
} = defineProps<{
  at?: number;
  for?: number;
  from?: [x: number, y: number];
  goo?: number;
  leave?: "back" | "shrink";
  out?: number;
  outFor?: number;
  size?: number;
  x: number;
  y: number;
}>();

const liquid = inject(LIQUID);
const remove = liquid?.add(() => (now, inks) => {
  drop({ at, from, goo: goo ?? liquid.goo(), leave, out, outTime, size, time, to: [x, y] })(now, inks);
});
onBeforeUnmount(() => remove?.());
</script>

<template><!-- Drawn by the Liquid around it. --></template>
