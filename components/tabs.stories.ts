import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Tabs from "./tabs.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    label: "Ticket",
    tabs: [
      { id: "description", label: "Description" },
      { id: "comments", label: "Comments", count: 3 },
      { id: "activity", label: "Activity", count: 1, attention: true },
    ],
  },
  component: Tabs,
  title: "Navigation/Tabs",
} satisfies Meta<typeof Tabs>;

export default meta;

export const Playground: Story = {};
