import type { Meta, StoryObj } from "@storybook/vue3-vite";

import BoardCard from "./board-card.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    id: "CELA-173",
    title: "Rate limiting on login",
    team: "Auth",
    badge: "Bug",
    agents: [{ name: "Nova", state: "working" }],
    doing: { agent: { name: "Nova" }, text: "Planning the lockout" },
  },
  component: BoardCard,
  render: (args) => ({
    components: { BoardCard },
    setup: () => ({ args }),
    template: `<div style="width: 280px"><BoardCard v-bind="args" /></div>`,
  }),
  title: "Sidecar/BoardCard",
} satisfies Meta<typeof BoardCard>;

export default meta;

export const Playground: Story = {};

export const WithoutId: Story = { args: { id: undefined } };

export const WaitingOnYou: Story = {
  render: () => ({
    components: { BoardCard },
    template: `<div style="width: 280px"><BoardCard id="CELA-174" title="The board shows who works on each ticket" team="Product" :agents="[{ name: 'Wren', state: 'needs' }]" :needs="{ verb: 'Sign off', note: 'Ready to merge' }" /></div>`,
  }),
};
