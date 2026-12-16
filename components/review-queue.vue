<script lang="ts" setup>
import AgentAvatar from "./agent-avatar.vue";

const {
  agentName = "Chief of Staff",
  count,
  emptyText = "I’ll bring the next decision here when it’s ready.",
  emptyTitle = "Nothing needs you",
  subtitle,
  title = "to review",
} = defineProps<{
  agentName?: string;
  count: number;
  emptyText?: string;
  emptyTitle?: string;
  subtitle?: string;
  title?: string;
}>();
</script>

<template>
  <section v-if="!count" aria-label="Review queue" class="ink-rq ink-rq--empty">
    <AgentAvatar :name="agentName" :size="56" rank="chief" state="idle" />
    <h1 class="ink-rq__empty-title">{{ emptyTitle }}</h1>
    <p class="ink-rq__empty-text">{{ emptyText }}</p>
  </section>
  <section v-else aria-label="Review queue" class="ink-rq">
    <header class="ink-rq__head">
      <h1 class="ink-rq__title">
        <span class="ink-rq__count">{{ count }}</span>
        {{ title }}
      </h1>
      <p v-if="subtitle" class="ink-rq__sub">{{ subtitle }}</p>
    </header>
    <div class="ink-queue"><slot /></div>
  </section>
</template>

<style scoped>
.ink-queue {
  width: 100%;
  max-width: var(--column-width);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}
.ink-rq {
  width: 100%;
  max-width: var(--column-width);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}
.ink-rq__head {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}
.ink-rq__title {
  margin: 0;
  font-size: 28px;
  line-height: 32px;
  font-weight: 400;
  letter-spacing: -0.02em;
}
.ink-rq__count {
  font-variant-numeric: tabular-nums;
}
.ink-rq__sub {
  margin: 0;
  color: var(--ink-secondary);
}
.ink-rq--empty {
  align-items: center;
  text-align: center;
  gap: var(--space-3);
  box-sizing: border-box;
  padding: var(--space-12) var(--space-6);
}
.ink-rq__empty-title {
  margin: var(--space-2) 0 0;
  font-size: 28px;
  line-height: 32px;
  font-weight: 400;
  letter-spacing: -0.02em;
}
.ink-rq__empty-text {
  margin: 0;
  max-width: 320px;
  color: var(--ink-secondary);
}
</style>
