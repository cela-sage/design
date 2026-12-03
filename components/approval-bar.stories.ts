import type { Meta, StoryObj } from "@storybook/vue3-vite";

import ApprovalBar from "./approval-bar.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    title: "Merge rate limiting on login?",
    meta: "3 files changed, every check passes",
    approveLabel: "Merge it",
  },
  component: ApprovalBar,
  render: (args) => ({
    components: { ApprovalBar },
    setup: () => ({ args }),
    template: `<div style="width: 720px"><ApprovalBar v-bind="args" /></div>`,
  }),
  title: "Assistant/ApprovalBar",
} satisfies Meta<typeof ApprovalBar>;

export default meta;

export const Playground: Story = {};
