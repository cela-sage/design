<script lang="ts" setup>
const {
  lines,
  linked = false,
  size = "md",
} = defineProps<{
  /** How many lines show before it is cut. */
  lines?: number;
  /** What it quotes is on screen too, so a press leads there. */
  linked?: boolean;
  size?: "md" | "sm";
}>();
</script>

<template>
  <component
    :is="linked ? 'button' : 'blockquote'"
    class="ink-quote"
    :data-cut="!!lines"
    :data-linked="linked"
    :data-size="size"
    :style="{ '--ink-quote-lines': lines }"
    :type="linked ? 'button' : undefined"
  >
    <slot />
  </component>
</template>

<style scoped>
.ink-quote[data-size="sm"] {
  font-size: 13px;
  line-height: 18px;
}
.ink-quote[data-cut="true"] {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--ink-quote-lines);
}
.ink-quote[data-linked="true"] {
  appearance: none;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: color var(--duration-quick) var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .ink-quote[data-linked="true"]:hover {
    color: var(--ink);
  }
}
</style>
