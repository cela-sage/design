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
