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
