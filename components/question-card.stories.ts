import type { Meta, StoryObj } from "@storybook/vue3-vite";

import QuestionCard from "./question-card.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    agent: { name: "Auth", rank: "lead" },
    kicker: "Auth asks, in the thread on sign-in",
    question: "Should a locked account get an email?",
    options: [
      { label: "Send one", reason: "The owner learns why sign-in stopped" },
      { label: "Stay silent", reason: "An attacker learns nothing" },
    ],
    footer: "Your answer wakes Auth.",
  },
  component: QuestionCard,
  render: (args) => ({
    components: { QuestionCard },
    setup: () => ({ args }),
    template: `<div style="width: 480px"><QuestionCard v-bind="args" /></div>`,
  }),
  title: "The curtain/QuestionCard",
} satisfies Meta<typeof QuestionCard>;

export default meta;

export const Playground: Story = {};

export const Replaced: Story = {
  render: (args) => ({
    components: { QuestionCard },
    setup: () => ({ args }),
    template: `<div style="display: flex; flex-direction: column; gap: 12px; width: 480px">
      <QuestionCard v-bind="args" state="replaced" when="14:02" />
      <QuestionCard v-bind="args" />
    </div>`,
  }),
};

export const Earlier: Story = {
  args: { earlier: "14:02" },
};

export const Returned: Story = {
  args: { error: "Not done, and Auth is fixing it", state: "returned", when: "14:02" },
};

export const Pressing: Story = {
  args: { pressed: 0, state: "pressing" },
};
