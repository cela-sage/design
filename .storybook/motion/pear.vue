<script lang="ts" setup>
import { useTemplateRef } from "vue";

import Button from "../../components/button.vue";
import Cue from "../../components/cue.vue";
import Film from "../../components/film.vue";
import Kinetic from "../../components/kinetic.vue";
import { PEAR, pear } from "./pear";

const { clock = "once", now } = defineProps<{ clock?: "frame" | "loop" | "once"; now?: number }>();

const film = useTemplateRef<InstanceType<typeof Film>>("film");
</script>

<template>
  <Film ref="film" class="orchard" :clock="clock" :make="pear" :now="now">
    <svg aria-hidden="true" class="orchard__pear" data-film="pear" viewBox="0 0 32 32"><path :d="PEAR" /></svg>
    <Kinetic :at="1.2" class="orchard__title ink-text-display" tag="h1" text="One pear, from two drops." />
    <Cue :at="1.6"><Button variant="primary" @click="film?.replay()">Play it again</Button></Cue>
  </Film>
</template>

<style scoped>
.orchard {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: var(--space-6);
  height: 100vh;
  background: var(--canvas);
  color: var(--ink);
}
.orchard__pear {
  width: 160px;
  fill: var(--ink);
}
.orchard__title {
  margin: 0;
  font-weight: 500;
}
</style>
