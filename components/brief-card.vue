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
