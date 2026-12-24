<script lang="ts" setup>
import { computed } from "vue";
import { ICONS, type IconName, type IconPath } from "../utils/icons";

const {
  draws = false,
  name,
  size = 16,
} = defineProps<{
  /** Draws itself in, line by line, for one that was just made. */
  draws?: boolean;
  name: IconName | IconPath;
  size?: number;
}>();

const isNamed = (given: IconName | IconPath): given is IconName => Object.hasOwn(ICONS, given);
const path = computed(() => (isNamed(name) ? ICONS[name] : name));
</script>

<template>
  <svg
    :height="size"
    :stroke-width="((size < 24 ? 1.25 : 1.5) * 16) / size"
    :width="size"
    aria-hidden="true"
    class="ink-icon"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    viewBox="0 0 16 16"
  >
    <template v-if="draws">
      <path
        v-for="(stroke, at) in path.split(/(?=M)/)"
        :key="stroke"
        class="ink-cue ink-draw"
        :d="stroke"
        pathLength="1"
        :style="{ '--at': at * 0.2 }"
      />
    </template>
    <path v-else :d="path" />
  </svg>
</template>

<style scoped>
.ink-draw {
  --for: 0.7;
  --ink-ease: var(--ease-in-out);
}

@media (prefers-reduced-motion: reduce) {
  .ink-draw {
    animation: none;
  }
}
</style>
