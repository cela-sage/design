<script lang="ts" setup>
import { computed, ref } from "vue";

import { Blot, Flow, IconButton, Space } from "../../index";
import { FRUITS, SEED } from "./fruit";

const open = ref<string>();
const opened = computed(() => FRUITS.find(({ name }) => name === open.value));

const show = (name?: string): Promise<void> =>
  Space.move(() => {
    open.value = name;
  });
</script>

<template>
  <Flow class="shelf">
    <article v-if="opened" :data-space="`fruit:${opened.name}`" class="page">
      <IconButton class="page__back" icon="x" label="Back to the shelf" @click="show()" />
      <Blot :id="opened.name" :cuts="opened.cuts" :path="opened.path" :turn="opened.turn" class="page__fruit" />
      <div class="page__text">
        <h1 class="ink-text-display">{{ opened.name }}</h1>
        <p class="ink-arrive ink-text-body-lg">{{ opened.say }}</p>
        <div class="page__seeds">
          <Blot
            v-for="seed in opened.seeds"
            :id="`${opened.name}:${seed}`"
            :key="seed"
            :at="0.3 + 0.06 * (opened.seeds - seed)"
            :from="opened.name"
            :path="SEED"
          />
        </div>
      </div>
    </article>
    <template v-else>
      <button
        v-for="{ cuts, name, path, turn } in FRUITS"
        :key="name"
        :data-space="`fruit:${name}`"
        class="card"
        type="button"
        @click="show(name)"
      >
        <Blot :id="name" :cuts="cuts" :path="path" :turn="turn" class="card__fruit" />
        <span class="ink-text-subheading">{{ name }}</span>
      </button>
    </template>
  </Flow>
</template>

<style scoped>
.shelf {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: var(--space-4);
  align-items: center;
  box-sizing: border-box;
  height: 100dvh;
  padding: var(--space-10);
}
.card,
.page {
  border: 0;
  border-radius: var(--radius-xl);
  background: var(--surface);
  color: var(--ink);
}
.card {
  display: grid;
  justify-items: center;
  gap: var(--space-5);
  padding: var(--space-10) var(--space-4) var(--space-6);
  font: inherit;
  cursor: pointer;
}
.card__fruit {
  width: 96px;
}
.page {
  position: relative;
  display: flex;
  gap: var(--space-12);
  align-items: center;
  justify-content: center;
  height: 100%;
}
.page__back {
  position: absolute;
  top: var(--space-4);
  right: var(--space-4);
}
.page__fruit {
  width: min(32vw, 260px);
}
.page__text h1,
.page__text p {
  margin: 0 0 var(--space-4);
}
.page__seeds {
  display: flex;
  gap: var(--space-3);
}
</style>
