<script lang="ts" setup>
import { computed } from "vue";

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
  pressed,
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
  pressed?: number | "other";
  question: string;
  replaced?: string;
  state?: "asked" | "pressing" | "replaced" | "returned";
  when?: string;
}>();

const emit = defineEmits<{ pick: [choice: "other" | number] }>();

const held = computed(() => (state === "pressing" ? pressed : undefined));
const closed = computed(() => state === "replaced" || state === "returned");
const choose = (choice: "other" | number): void => {
  if (state !== "pressing") emit("pick", choice);
};
</script>

<template>
  <section v-if="closed" aria-label="Question" :class="`ink-ask ink-ask--sent ink-ask--${state}`">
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
      :aria-busy="held === index"
      :aria-disabled="held === index"
      :disabled="state === 'pressing' && held !== index"
      :pressed="held === index"
      :reason="option.reason"
      @click="choose(index)"
    />
    <QuestionOption
      v-if="other"
      class="ink-question__option--other"
      :label="other"
      :aria-busy="held === 'other'"
      :aria-disabled="held === 'other'"
      :disabled="state === 'pressing' && held !== 'other'"
      :letter="LETTERS.charAt(options.length)"
      :pressed="held === 'other'"
      @click="choose('other')"
    />
    <ErrorLine v-if="error" :text="error" />
    <div v-if="footer" class="ink-question__footer">{{ footer }}</div>
  </section>
</template>
