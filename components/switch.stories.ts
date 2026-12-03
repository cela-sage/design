import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Switch from "./switch.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { label: "Let Nova merge on its own", description: "It still asks before a push to main." },
  component: Switch,
  title: "Input/Switch",
} satisfies Meta<typeof Switch>;

export default meta;

export const Playground: Story = {};
