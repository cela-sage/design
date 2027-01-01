<script lang="ts" setup>
import { computed, ref } from "vue";

import Icon from "./icon.vue";

const {
  command,
  duration,
  exitCode,
  maxLines = 8,
  output,
  running = false,
} = defineProps<{
  command: string;
  duration?: string;
  exitCode?: number;
  maxLines?: number;
  output?: string;
  running?: boolean;
}>();

const all = ref(false);
const lines = computed(() => (output ?? "").replace(/\n+$/, "").split("\n"));
const hidden = computed(() => (!all.value && lines.value.length > maxLines ? lines.value.length - maxLines : 0));
const shown = computed(() => (hidden.value ? lines.value.slice(-maxLines) : lines.value));
const exited = computed(() => typeof exitCode === "number");
const failed = computed(() => exited.value && exitCode !== 0);
</script>

<template>
  <figure :class="{ 'ink-term--failed': failed }" class="ink-term">
    <figcaption class="ink-term__head">
      <span aria-hidden="true" class="ink-term__prompt">$</span>
      <code class="ink-term__cmd">{{ command }}</code>
      <span v-if="running" class="ink-term__status">
        <span aria-hidden="true" class="ink-tool__dot ink-live"><span class="ink-live__ring" /></span>
        running
      </span>
      <span v-else-if="exited" class="ink-term__status">
        <Icon :name="failed ? 'x' : 'check'" :size="12" />
        exit {{ exitCode }}
      </span>
      <span v-if="duration" class="ink-term__time">{{ duration }}</span>
    </figcaption>
    <div v-if="output" class="ink-term__body">
      <button v-if="hidden" class="ink-term__more" type="button" @click="all = true">
        Show {{ hidden }} earlier {{ hidden === 1 ? "line" : "lines" }}
      </button>
      <pre :aria-label="`Output of ${command}`" class="ink-term__out" tabindex="0">{{ shown.join("\n") }}</pre>
    </div>
  </figure>
</template>

<style scoped>
.ink-term {
  margin: 0;
  width: 100%;
  max-width: var(--column-width);
  box-sizing: border-box;
  overflow: hidden;
  background: var(--canvas);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 18px;
}
.ink-term__head {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 6px var(--space-3);
  background: var(--surface-raised);
  border-bottom: 1px solid var(--line);
  color: var(--ink-tertiary);
}
.ink-term__head:last-child {
  border-bottom: 0;
}
.ink-term__prompt {
  flex: none;
  user-select: none;
}
.ink-term__cmd {
  flex: 1;
  min-width: 0;
  font: inherit;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ink-term__status {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.ink-term--failed .ink-term__status {
  color: var(--danger);
}
.ink-term__time {
  flex: none;
  font-variant-numeric: tabular-nums;
}
.ink-term__more {
  appearance: none;
  display: block;
  width: 100%;
  padding: 6px var(--space-3);
  border: 0;
  border-bottom: 1px dashed var(--line);
  background: transparent;
  color: var(--ink-secondary);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.ink-term__more:hover {
  color: var(--ink);
  background: var(--surface);
}
.ink-term__more:focus-visible,
.ink-term__out:focus-visible {
  outline-offset: -2px;
}
.ink-term__out {
  margin: 0;
  padding: var(--space-2) var(--space-3);
  font: inherit;
  color: var(--ink-secondary);
  white-space: pre;
  overflow-x: auto;
}
</style>
