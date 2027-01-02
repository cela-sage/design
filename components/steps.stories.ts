import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Steps from "./steps.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    current: 2,
    label: "New project",
    steps: ["Folders", "Face", "Domains", "Rules", "Create"],
  },
  component: Steps,
  title: "Navigation/Steps",
} satisfies Meta<typeof Steps>;

export default meta;

export const Playground: Story = {};

export const GoBack: Story = { args: { back: true } };

export const FirstStep: Story = { args: { current: 0 } };

export const AllDone: Story = { args: { current: 3, label: "Review", steps: ["Built", "Checked", "You"] } };
