import type { Meta, StoryObj } from "@storybook/vue3-vite";

import TeamRow from "./team-row.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    name: "auth",
    lead: { name: "Lachlan", color: "cobalt", eyes: "round", rank: "lead", state: "working", wear: "artichoke" },
    current: true,
  },
  component: TeamRow,
  render: (args) => ({
    components: { TeamRow },
    setup: () => ({ args }),
    template: `<div style="width: 248px"><TeamRow v-bind="args" /></div>`,
  }),
  title: "Sidecar/TeamRow",
} satisfies Meta<typeof TeamRow>;

export default meta;

export const Playground: Story = {};

export const ASidebar: Story = {
  render: () => ({
    components: { TeamRow },
    template: `<div style="width: 248px; display: flex; flex-direction: column; gap: 2px"><TeamRow name="auth" :lead="{ name: 'Lachlan', color: 'cobalt', eyes: 'round', rank: 'lead', state: 'working', wear: 'artichoke' }" current /><TeamRow name="billing" :lead="{ name: 'Bill', color: 'teal', eyes: 'half', rank: 'lead', state: 'blocked', wear: 'coin' }" note="Blocked on a review" /><TeamRow name="search" :lead="{ name: 'Finn', color: 'mint', eyes: 'bead', rank: 'lead', wear: 'lens' }" /></div>`,
  }),
};
