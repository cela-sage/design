<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import ErrorLine from "./error-line.vue";
import Icon from "./icon.vue";
import QuestionOption from "./question-option.vue";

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
  state?: "asked" | "replaced" | "returned";
  when?: string;
}>();

const emit = defineEmits<{ pick: [choice: "other" | number] }>();
</script>

<template>
  <section v-if="state !== 'asked'" aria-label="Question" :class="`ink-ask ink-ask--sent ink-ask--${state}`">
    <div :class="['ink-ask__done', state === 'returned' && 'ink-ask__returned']">
      <Icon v-if="state === 'returned'" :size="14" name="x" />
      <span class="ink-ask__said">{{ state === "returned" ? error : replaced }}</span>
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
    <QuestionOption
      v-for="(option, index) in options"
      :key="index"
      :label="option.label"
      :letter="LETTERS.charAt(index)"
      :reason="option.reason"
      @click="emit('pick', index)"
    />
    <QuestionOption
      v-if="other"
      class="ink-question__option--other"
      :label="other"
      :letter="LETTERS.charAt(options.length)"
      @click="emit('pick', 'other')"
    />
    <ErrorLine v-if="error" :text="error" />
    <div v-if="footer" class="ink-question__footer">{{ footer }}</div>
  </section>
</template>
