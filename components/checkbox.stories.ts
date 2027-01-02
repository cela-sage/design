import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Checkbox from "./checkbox.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { checked: false, label: "Mark as done" },
  component: Checkbox,
  title: "Inputs/Checkbox",
} satisfies Meta<typeof Checkbox>;

export default meta;

export const Playground: Story = {};

export const Checked: Story = { args: { checked: true, label: "Mark as not done" } };

export const Mixed: Story = { args: { label: "Commit this folder", mixed: true } };
