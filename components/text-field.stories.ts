import type { Meta, StoryObj } from "@storybook/vue3-vite";

import TextField from "./text-field.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { label: "Worktree", hint: "Where this agent keeps its changes.", icon: "file", mono: true },
  component: TextField,
  render: (args) => ({
    components: { TextField },
    setup: () => ({ args }),
    template: `<div style="width: 360px"><TextField v-bind="args" placeholder="worktrees/nova" /></div>`,
  }),
  title: "Input/TextField",
} satisfies Meta<typeof TextField>;

export default meta;

export const Playground: Story = {};

export const WithAnError: Story = {
  render: () => ({
    components: { TextField },
    template: `<div style="width: 360px"><TextField label="Team name" model-value="auth" error="A team called auth already exists. Pick another name." /></div>`,
  }),
};
