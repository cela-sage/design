<script lang="ts" setup>
import { computed } from "vue";

import { Cues } from "../utils/cues";

const {
  at = 0,
  by = "word",
  for: takes = 0.7,
  out,
  outFor = 0.5,
  stagger = 0.09,
  tag = "p",
  text,
} = defineProps<{
  at?: number;
  by?: "line" | "word";
  for?: number;
  out?: number;
  outFor?: number;
  stagger?: number;
  tag?: string;
  text: string;
}>();

interface Piece {
  style: Record<string, number>;
  word: string;
}

const lines = computed<Piece[][]>(() => {
  const rows = text.split("\n").map((line) => (by === "line" ? [line] : line.split(" ").filter(Boolean)));
  const cues = Cues.stagger({ count: rows.flat().length, gap: stagger, timing: { at, for: takes, out, outFor } });
  let index = 0;
  return rows.map((row) => row.map((word) => ({ style: Cues.style(cues[index++] ?? {}), word })));
});
</script>

<template>
  <component :is="tag" :aria-label="text.replaceAll('\n', ' ')" class="ink-kinetic">
    <span v-for="(line, row) in lines" :key="row" aria-hidden="true" class="ink-kinetic__line">
      <template v-for="(piece, column) in line" :key="column">
        <span class="ink-kinetic__mask">
          <span :style="piece.style" class="ink-cue ink-rise">{{ piece.word }}</span>
        </span>
        {{ column < line.length - 1 ? " " : "" }}
      </template>
    </span>
  </component>
</template>
