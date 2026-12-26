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
        lead: {
          name: "Lachlan",
          activity: "Reading the session code",
          color: "cobalt",
          eyes: "round",
          state: "thinking",
          wear: "artichoke",
        },
        members: [
          { name: "Nova", activity: "Planning rate limiting", color: "cobalt", state: "working" },
          { name: "Pike", color: "cobalt" },
        ],
      },
      {
        name: "Billing",
        lead: {
          name: "Bill",
          activity: "Blocked on a review",
          color: "teal",
          eyes: "round",
          state: "blocked",
          wear: "pumpkin",
        },
        members: [
          { name: "Wren", color: "teal", state: "done" },
          { name: "Juno", color: "teal", state: "working" },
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
