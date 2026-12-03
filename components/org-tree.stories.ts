import type { Meta, StoryObj } from "@storybook/vue3-vite";

import OrgTree from "./org-tree.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    chief: { name: "Chief of Staff", activity: "Waiting on you", waiting: 2, state: "needs" },
    current: "Nova",
    domains: [
      {
        name: "Auth",
        lead: { name: "Auth", state: "thinking", activity: "Reading the session code" },
        members: [{ name: "Nova", state: "working", activity: "Planning rate limiting" }, { name: "Pike" }],
      },
      {
        name: "Billing",
        lead: { name: "Billing", state: "blocked", activity: "Blocked on a review" },
        members: [
          { name: "Wren", state: "done" },
          { name: "Juno", state: "working" },
        ],
      },
    ],
  },
  component: OrgTree,
  render: (args) => ({
    components: { OrgTree },
    setup: () => ({ args }),
    template: `<div style="width: 760px"><OrgTree v-bind="args" /></div>`,
  }),
  title: "Sidecar/OrgTree",
} satisfies Meta<typeof OrgTree>;

export default meta;

export const Playground: Story = {};
