<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import ErrorLine from "./error-line.vue";
import Icon from "./icon.vue";

const LETTERS = "ABCDEFGH";

const {
  agent,
  earlier,
  earlierLabel = "An earlier version was sent",
  error,
  footer,
  kicker,
  options,
  other = "Something else",
  question,
  replaced = "Replaced by the card below",
  state = "asked",
  when,
} = defineProps<{
  agent?: Agent;
  earlier?: string;
  earlierLabel?: string;
  error?: string;
  footer?: string;
  kicker?: string;
  options: { label: string; reason?: string }[];
  other?: string;
  question: string;
  replaced?: string;
  state?: "asked" | "replaced";
  when?: string;
}>();

const emit = defineEmits<{ pick: [choice: "other" | number] }>();
</script>

<template>
  <section v-if="state === 'replaced'" aria-label="Question" class="ink-ask ink-ask--sent ink-ask--replaced">
    <div class="ink-ask__done">
      <span class="ink-ask__said">{{ replaced }}</span>
      <span v-if="when" class="ink-ask__when">{{ when }}</span>
    </div>
  </section>
  <section v-else aria-label="Question" class="ink-question">
    <div class="ink-question__kicker">
      <AgentAvatar v-if="agent" v-bind="Agent.face(agent)" :size="16" state="needs" />
      {{ kicker ?? (agent ? `${agent.name} asks` : "Question") }}
    </div>
    <h3 class="ink-question__title">{{ question }}</h3>
    <div v-if="earlier" class="ink-ask__done ink-question__earlier">
      <Icon :size="14" name="check" />
      <span class="ink-ask__said">{{ earlierLabel }}</span>
      <span class="ink-ask__when">{{ earlier }}</span>
    </div>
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
    <ErrorLine v-if="error" :text="error" />
    <div v-if="footer" class="ink-question__footer">{{ footer }}</div>
  </section>
</template>
