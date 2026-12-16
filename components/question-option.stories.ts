import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import Button from "./button.vue";
import QuestionOption from "./question-option.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { letter: "A", label: "Send one", reason: "The owner learns why sign-in stopped" },
  component: QuestionOption,
  render: (args) => ({
    components: { QuestionOption },
    setup: () => ({ args }),
    template: `<div style="width: 480px"><QuestionOption v-bind="args" /></div>`,
  }),
  title: "The curtain/QuestionOption",
} satisfies Meta<typeof QuestionOption>;

export default meta;

export const Playground: Story = {};

export const States: Story = {
  render: () => ({
    components: { QuestionOption },
    template: `<div style="display: flex; flex-direction: column; width: 480px">
      <QuestionOption letter="A" label="Send one" reason="The owner learns why sign-in stopped" />
      <QuestionOption letter="B" label="Stay silent" reason="An attacker learns nothing" pressed />
      <QuestionOption letter="C" label="Ask the owner first" reason="Takes Touch ID" reason-icon="fingerprint" />
      <QuestionOption letter="D" label="Wait for the review" reason="Held while the answer is on its way" disabled />
    </div>`,
  }),
};

export const Typed: Story = {
  render: () => ({
    components: { Button, QuestionOption },
    setup: () => ({ text: ref("Send one after the second try") }),
    template: `<div style="display: flex; flex-direction: column; width: 480px">
      <QuestionOption letter="A" label="Send one" reason="The owner learns why sign-in stopped" />
      <QuestionOption letter="B" label="Stay silent" reason="An attacker learns nothing" />
      <QuestionOption letter="C" :pressed="!!text.trim()">
        <input v-model="text" aria-label="Your own answer" placeholder="Something else" style="flex: 1; min-width: 0; padding: 0; border: 0; background: transparent; color: var(--ink); font: inherit; outline: none" />
        <Button v-if="text.trim()" kbd="↵" size="sm" variant="primary">Send</Button>
      </QuestionOption>
    </div>`,
  }),
};
