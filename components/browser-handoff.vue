<script lang="ts" setup>
import type { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Button from "./button.vue";

const {
  agentName = "Chief of Staff",
  follow = true,
  note,
  state = "working",
  text = "We opened a sign-in page. Finish there and come back. This window updates by itself.",
  title = "Continue in your browser",
} = defineProps<{
  agentName?: string;
  follow?: boolean;
  note?: string;
  state?: Agent.State;
  text?: string;
  title?: string;
}>();

const emit = defineEmits<{ cancel: []; copy: []; reopen: [] }>();
</script>

<template>
  <div class="ink-handoff" role="status">
    <AgentAvatar :follow="follow ? 'pointer' : undefined" :name="agentName" :size="56" :state="state" rank="chief" />
    <h1 class="ink-handoff__title">{{ title }}</h1>
    <p class="ink-handoff__text">{{ text }}</p>
    <div class="ink-handoff__actions">
      <Button size="sm" variant="secondary" @click="emit('reopen')">Reopen link</Button>
      <Button size="sm" variant="ghost" @click="emit('copy')">Copy link</Button>
      <Button size="sm" variant="ghost" @click="emit('cancel')">Cancel</Button>
    </div>
    <p v-if="note" class="ink-handoff__note">{{ note }}</p>
  </div>
</template>

<style scoped>
.ink-handoff {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-4);
  padding: var(--space-12) var(--space-6);
  box-sizing: border-box;
  max-width: 480px;
  margin: 0 auto;
}
.ink-handoff__title {
  margin: var(--space-2) 0 0;
  font-size: 28px;
  line-height: 32px;
  font-weight: 400;
  letter-spacing: -0.02em;
}
.ink-handoff__text {
  margin: 0;
  color: var(--ink-secondary);
  font-size: 14px;
  line-height: 20px;
  max-width: 360px;
}
.ink-handoff__actions {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
  justify-content: center;
}
.ink-handoff__note {
  margin: 0;
  color: var(--ink-tertiary);
  font-size: 12px;
  line-height: 16px;
  max-width: 320px;
}
</style>
