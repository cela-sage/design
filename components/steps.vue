<script lang="ts" setup>
import Icon from "./icon.vue";

const {
  back = false,
  current,
  label = "Steps",
  steps,
} = defineProps<{
  back?: boolean;
  current: number;
  label?: string;
  steps: string[];
}>();

const emit = defineEmits<{ select: [index: number] }>();

const placeOf = (index: number): "done" | "later" | "now" => {
  if (index === current) return "now";
  return index < current ? "done" : "later";
};

const canGoBack = (index: number): boolean => back && index < current;

const onClick = (index: number): void => {
  if (canGoBack(index)) emit("select", index);
};
</script>

<template>
  <ol :aria-label="label" class="ink-steps">
    <li
      v-for="(step, index) in steps"
      :key="step"
      :aria-current="index === current ? 'step' : undefined"
      :data-at="placeOf(index)"
      class="ink-steps__step"
    >
      <component
        :is="canGoBack(index) ? 'button' : 'span'"
        :type="canGoBack(index) ? 'button' : undefined"
        class="ink-steps__label"
        @click="onClick(index)"
      >
        <span class="ink-steps__n">
          <Icon v-if="index < current" :size="12" name="check" />
          <template v-else>{{ index + 1 }}</template>
        </span>
        {{ step }}
      </component>
    </li>
  </ol>
</template>

<style scoped>
.ink-steps {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  line-height: 18px;
  color: var(--ink-tertiary);
}
.ink-steps__step {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  white-space: nowrap;
}
.ink-steps__step + .ink-steps__step::before {
  content: "";
  flex: none;
  width: 24px;
  height: 1px;
  background: var(--line-strong);
  opacity: 0.5;
}
.ink-steps__label {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-xs);
  background: transparent;
  color: inherit;
  font: inherit;
}
button.ink-steps__label {
  cursor: pointer;
  transition: color var(--duration-quick) var(--ease-out);
}
button.ink-steps__label:hover {
  color: var(--ink);
}
.ink-steps__n {
  display: inline-grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: var(--radius-xs);
  background: var(--ink-fill, var(--surface-raised));
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
  font-weight: 500;
}
.ink-steps__step[data-at="done"] {
  color: var(--ink-secondary);
}
.ink-steps__step[data-at="now"] {
  color: var(--ink);
  font-weight: 500;
}
.ink-steps__step[data-at="now"] .ink-steps__n {
  background: var(--invert);
  color: var(--on-invert);
}
</style>
