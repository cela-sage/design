<script lang="ts" setup>
export interface BriefSection {
  items: { text: string; time?: string }[];
  label: string;
  needs?: boolean;
}

const {
  footer,
  kicker,
  sections,
  title,
  variant = "screen",
} = defineProps<{
  footer?: string;
  kicker?: string;
  sections: BriefSection[];
  title: string;
  variant?: "print" | "screen";
}>();
</script>

<template>
  <section
    :aria-label="title"
    :class="{ 'ink-brief--print': variant === 'print' }"
    :data-theme="variant === 'print' ? 'light' : undefined"
    class="ink-brief"
  >
    <header class="ink-brief__head">
      <div v-if="kicker" class="ink-brief__kicker">{{ kicker }}</div>
      <h2 class="ink-brief__title">{{ title }}</h2>
    </header>
    <div
      v-for="section in sections"
      :key="section.label"
      :class="{ 'ink-brief__section--needs': section.needs }"
      class="ink-brief__section"
    >
      <div class="ink-brief__label">
        {{ section.label }}
        <span class="ink-brief__count">{{ section.items.length }}</span>
      </div>
      <ul class="ink-brief__list">
        <li v-for="(item, index) in section.items" :key="index" class="ink-brief__item">
          <span v-if="item.time" class="ink-brief__time">{{ item.time }}</span>
          <span>{{ item.text }}</span>
        </li>
      </ul>
    </div>
    <div v-if="footer" class="ink-brief__footer">{{ footer }}</div>
  </section>
</template>

<style scoped>
.ink-brief {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  width: 100%;
  max-width: var(--column-width);
  box-sizing: border-box;
  padding: var(--space-6);
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
}
.ink-brief__kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-tertiary);
}
.ink-brief__head {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.ink-brief__title {
  margin: 0;
  font-size: 28px;
  line-height: 32px;
  font-weight: 400;
  letter-spacing: -0.02em;
}
.ink-brief__section {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.ink-brief__label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-secondary);
}
.ink-brief__count {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  box-sizing: border-box;
  border-radius: var(--radius-xs);
  border: 0;
  background: var(--ink-fill, var(--surface-raised));
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.ink-brief__section--needs .ink-brief__count {
  background: var(--invert);
  border-color: var(--invert);
  color: var(--on-invert);
}
.ink-brief__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}
.ink-brief__item {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-2) 0;
  border-top: 1px solid var(--line);
  font-size: 14px;
  line-height: 20px;
}
.ink-brief__time {
  flex: none;
  width: 44px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--ink-tertiary);
  font-variant-numeric: tabular-nums;
}
.ink-brief__footer {
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
}
.ink-brief--print {
  --canvas: #ffffff;
  --ink: #000000;
  --invert: #000000;
  --on-invert: #ffffff;
  width: 384px;
  max-width: 384px;
  padding: var(--space-4);
  gap: var(--space-4);
  background: var(--canvas);
  border: 0;
  border-radius: 0;
  font-family: var(--font-mono);
}
.ink-brief--print .ink-brief__kicker,
.ink-brief--print .ink-brief__label,
.ink-brief--print .ink-brief__time,
.ink-brief--print .ink-brief__footer {
  color: var(--ink);
}
.ink-brief--print .ink-brief__title {
  font-family: var(--font-sans);
  font-size: 24px;
  line-height: 28px;
  font-weight: 500;
}
.ink-brief--print .ink-brief__item {
  border-top: 1px dashed var(--ink);
  font-size: 13px;
}
.ink-brief--print .ink-brief__count {
  border-color: var(--ink);
}
.ink-brief--print .ink-brief__footer {
  border-top: 2px solid var(--ink);
  padding-top: var(--space-2);
}
</style>
