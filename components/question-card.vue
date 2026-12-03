<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";

const LETTERS = "ABCDEFGH";

const {
  agent,
  footer,
  kicker,
  options,
  other = "Something else",
  question,
} = defineProps<{
  agent?: Agent;
  footer?: string;
  kicker?: string;
  options: { label: string; reason?: string }[];
  other?: string;
  question: string;
}>();

const emit = defineEmits<{ pick: [choice: "other" | number] }>();
</script>

<template>
  <section aria-label="Question" class="ink-question">
    <div class="ink-question__kicker">
      <AgentAvatar v-if="agent" v-bind="Agent.face(agent)" :size="16" state="needs" />
      {{ kicker ?? (agent ? `${agent.name} asks` : "Question") }}
    </div>
    <h3 class="ink-question__title">{{ question }}</h3>
    <button
      v-for="(option, index) in options"
      :key="index"
      class="ink-question__option"
      type="button"
      @click="emit('pick', index)"
    >
      <kbd class="ink-question__letter">{{ LETTERS.charAt(index) }}</kbd>
      <span class="ink-question__text">
        <span>{{ option.label }}</span>
        <span v-if="option.reason" class="ink-question__reason">{{ option.reason }}</span>
      </span>
    </button>
    <button
      v-if="other"
      class="ink-question__option ink-question__option--other"
      type="button"
      @click="emit('pick', 'other')"
    >
      <kbd class="ink-question__letter">{{ LETTERS.charAt(options.length) }}</kbd>
      <span class="ink-question__text">{{ other }}</span>
    </button>
    <div v-if="footer" class="ink-question__footer">{{ footer }}</div>
  </section>
</template>
