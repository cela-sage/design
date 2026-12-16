<script lang="ts" setup>
import { computed } from "vue";

import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Button from "./button.vue";
import Icon from "./icon.vue";
import StatePill from "./state-pill.vue";

const RISK = {
  high: "High risk · always asks you",
  low: "Low risk · can run on its own next time",
} as const;

const {
  agent,
  approveLabel = "Approve",
  kind,
  risk,
  source,
  time,
  title,
  why,
} = defineProps<{
  agent: Agent;
  approveLabel?: string;
  kind?: string;
  risk?: keyof typeof RISK;
  source?: { href?: string; label: string };
  time?: string;
  title: string;
  why?: string;
}>();

const emit = defineEmits<{ approve: []; edit: []; reject: [] }>();

const status = defineModel<"approved" | "open" | "rejected">("status", { default: "open" });
const approved = computed(() => status.value === "approved");

const approve = (): void => {
  status.value = "approved";
  emit("approve");
};

const reject = (): void => {
  status.value = "rejected";
  emit("reject");
};
</script>

<template>
  <article v-if="status !== 'open'" :aria-label="`Resolved: ${title}`" class="ink-review ink-review--resolved">
    <AgentAvatar v-bind="Agent.face(agent)" :size="20" :state="approved ? 'done' : 'idle'" />
    <p class="ink-review__title">{{ title }}</p>
    <StatePill :state="approved ? 'done' : 'idle'">{{ approved ? "Approved" : "Rejected" }}</StatePill>
    <Button size="sm" variant="ghost" @click="status = 'open'">Undo</Button>
  </article>
  <article v-else :aria-label="`Review: ${title}`" class="ink-review">
    <div class="ink-review__top">
      <AgentAvatar v-bind="Agent.face(agent)" :size="20" state="needs" />
      <span class="ink-review__agent">{{ agent.name }}</span>
      <span v-if="kind" class="ink-review__kind">{{ kind }}</span>
      <span v-if="time" class="ink-review__time">{{ time }}</span>
    </div>
    <h3 class="ink-review__title">{{ title }}</h3>
    <p v-if="why" class="ink-review__why">
      {{ why }}
      <a v-if="source" :href="source.href ?? '#'" class="ink-review__source">
        {{ source.label }}
        <Icon :size="12" name="external" />
      </a>
    </p>
    <div v-if="$slots.default" class="ink-review__preview"><slot /></div>
    <div class="ink-review__actions">
      <span class="ink-review__risk">{{ risk ? RISK[risk] : "" }}</span>
      <Button kbd="R" variant="ghost" @click="reject">Reject</Button>
      <Button kbd="E" variant="secondary" @click="emit('edit')">Edit</Button>
      <Button kbd="↵" variant="primary" @click="approve">{{ approveLabel }}</Button>
    </div>
  </article>
</template>

<style scoped>
.ink-review {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: 100%;
  max-width: var(--column-width);
  box-sizing: border-box;
  padding: var(--space-5);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
}
.ink-review__top {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}
.ink-review__agent {
  font-weight: 500;
}
.ink-review__kind {
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 14px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-tertiary);
}
.ink-review__time {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
}
.ink-review__title {
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.ink-review__why {
  margin: -8px 0 0;
  font-size: 13px;
  line-height: 18px;
  color: var(--ink-secondary);
}
.ink-review__source {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 3px;
}
.ink-review__preview {
  background: var(--canvas);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  color: var(--ink-secondary);
}
.ink-review__preview :deep(p) {
  margin: 0 0 var(--space-2);
}
.ink-review__preview :deep(p:last-child) {
  margin-bottom: 0;
}
.ink-review__preview :deep(.ink-diff) {
  border: 0;
  margin: calc(var(--space-4) * -1);
}
.ink-review__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
}
.ink-review__risk {
  margin-right: auto;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-tertiary);
}
.ink-review--resolved {
  flex-direction: row;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
}
.ink-review--resolved .ink-review__title {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ink-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
