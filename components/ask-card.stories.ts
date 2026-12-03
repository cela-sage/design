import type { Meta, StoryObj } from "@storybook/vue3-vite";

import AskCard from "./ask-card.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    title: "Merge rate limiting on login?",
    reason: "Five failed sign-ins lock an account for 15 minutes. Every check passes.",
    action: "Merge it",
    dismiss: "Look first",
    risk: "Push",
    runs: "merge, then deploy to staging",
  },
  component: AskCard,
  render: (args) => ({
    components: { AskCard },
    setup: () => ({ args }),
    template: `<div style="width: 600px"><AskCard v-bind="args" /></div>`,
  }),
  title: "The curtain/AskCard",
} satisfies Meta<typeof AskCard>;

export default meta;

export const Playground: Story = {};

export const Delete: Story = {
  render: () => ({
    components: { AskCard },
    template: `<div style="width: 600px"><AskCard title="Delete the scratch clones?" reason="Two scratch clones from last night. Nothing else points at them." action="Delete both" dismiss="Keep them" risk="Delete" runs="remove two scratch folders" danger /></div>`,
  }),
};
