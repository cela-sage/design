import type { Meta, StoryObj } from "@storybook/vue3-vite";

import TeamRow from "./team-row.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { name: "auth", lead: { name: "Auth", rank: "lead", state: "working" }, current: true },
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
    template: `<div style="width: 248px; display: flex; flex-direction: column; gap: 2px"><TeamRow name="auth" :lead="{ name: 'Auth', rank: 'lead', state: 'working' }" current /><TeamRow name="billing" :lead="{ name: 'Billing', rank: 'lead', state: 'blocked' }" note="Blocked on a review" /><TeamRow name="search" :lead="{ name: 'Search', rank: 'lead' }" /></div>`,
  }),
};
