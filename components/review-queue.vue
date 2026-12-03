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
