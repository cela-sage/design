<script lang="ts" setup>
import { computed } from "vue";

export interface DiffLine {
  n?: number;
  text: string;
  type?: "add" | "del";
}

const SIGN = { add: "+", del: "-" } as const;

const { file, lines } = defineProps<{
  file: string;
  lines: DiffLine[];
}>();

const added = computed(() => lines.filter((line) => line.type === "add").length);
const removed = computed(() => lines.filter((line) => line.type === "del").length);
</script>

<template>
  <figure class="ink-diff">
    <figcaption class="ink-diff__file">
      <span>{{ file }}</span>
      <span class="ink-diff__stats">
        <span class="ink-diff__add">+{{ added }}</span>
        <span class="ink-diff__del">-{{ removed }}</span>
      </span>
    </figcaption>
    <div class="ink-diff__body">
      <div
        v-for="(line, index) in lines"
        :key="index"
        :class="line.type && `ink-diff__line--${line.type}`"
        class="ink-diff__line"
      >
        <span class="ink-diff__ln">{{ line.n }}</span>
        <span class="ink-diff__sign">{{ line.type ? SIGN[line.type] : " " }}</span>
        <span>{{ line.text }}</span>
      </div>
    </div>
  </figure>
</template>
