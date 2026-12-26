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

export const Projects: Story = {
  args: {
    chief: { name: "Chief of Staff", activity: "Moss has a sign-off for you" },
    current: undefined,
    domains: [
      {
        name: "Tidal",
        lead: {
          name: "Milo",
          activity: "Planning the next release",
          color: "#3f8cff",
          rank: "project",
          state: "thinking",
        },
        members: [
          { name: "Drew", color: "violet", eyes: "round", rank: "lead", state: "working", wear: "pear" },
          { name: "Graham", color: "amber", eyes: "round", rank: "lead", wear: "corn" },
        ],
      },
      {
        name: "Moss",
        lead: {
          name: "Fern",
          activity: "Ready for your sign-off",
          color: "#13c26b",
          rank: "project",
          state: "needs",
          waiting: 1,
        },
        members: [
          { name: "Wren", color: "sky", eyes: "round", rank: "lead", state: "done", wear: "cactus" },
          { name: "Blair", color: "pink", eyes: "tall", rank: "lead", state: "working", wear: "tulip" },
        ],
      },
    ],
    label: "Every project",
  },
};
