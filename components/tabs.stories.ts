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

export const Steps: Story = {
  args: {
    label: "Steps",
    modelValue: "domains",
    tabs: [
      { id: "folders", label: "Folders", state: "done" },
      { id: "face", label: "Face", state: "done" },
      { id: "domains", label: "Domains" },
      { id: "rules", label: "Rules", state: "waiting" },
      { id: "create", label: "Create", state: "waiting" },
    ],
  },
};
