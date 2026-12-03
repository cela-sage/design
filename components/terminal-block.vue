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
        <span aria-hidden="true" class="ink-tool__dot" />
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
