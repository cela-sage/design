<script lang="ts" setup>
import { computed, useId } from "vue";

import type { RuleLine, RulePart, RuleTaker } from "../utils/rules";

import RuleRow from "./rule-row.vue";

const { lines, part, proposed, readonly, takers } = defineProps<{
  lines: RuleLine[];
  part: RulePart;
  proposed: RuleLine[];
  readonly: boolean;
  takers?: RuleTaker[];
}>();

const emit = defineEmits<{
  edit: [row: number, text: string];
  pick: [row: number, taker: string];
  remove: [row: number];
}>();
const id = useId();
const rows = computed(() => (readonly || part.add === false ? lines : [...lines, undefined]));
</script>

<template>
  <section :aria-labelledby="id" class="ink-rules__part">
    <h3 :id="id" class="ink-rules__label">{{ part.label }}</h3>
    <div class="ink-rules__lines">
      <RuleRow
        v-for="(line, row) in rows"
        :key="row"
        :add="part.add || undefined"
        :label="`${part.label}, line ${row + 1}`"
        :line="line"
        :readonly="readonly"
        :takers="takers"
        @pick="emit('pick', row, $event)"
        @remove="emit('remove', row)"
        @write="emit('edit', row, $event)"
      />
      <RuleRow
        v-for="line in proposed"
        :key="line.text"
        :label="`${part.label}, suggested`"
        :line="line"
        :takers="takers"
        proposed
        readonly
      />
    </div>
  </section>
</template>

<style scoped>
.ink-rules__part {
  display: grid;
  grid-template-columns: 144px minmax(0, 1fr);
}
.ink-rules__part + .ink-rules__part {
  margin-top: var(--space-4);
}
.ink-rules__label {
  position: sticky;
  top: 0;
  align-self: start;
  margin: 0;
  padding: var(--space-1) 0;
  color: var(--ink-secondary);
  font-size: 14px;
  font-weight: 400;
  line-height: 24px;
}
.ink-rules__lines {
  display: flex;
  flex-direction: column;
}
@container (max-width: 560px) {
  .ink-rules__part {
    grid-template-columns: minmax(0, 1fr);
  }
  .ink-rules__label {
    position: static;
    padding-left: var(--space-2);
  }
}
</style>
