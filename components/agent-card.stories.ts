import type { Meta, StoryObj } from "@storybook/vue3-vite";

import AgentCard from "./agent-card.vue";
import Button from "./button.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    name: "Nova",
    title: "Contributor on Auth",
    state: "working",
    activity: "Planning rate limiting on login.",
    facts: [
      { label: "Started", value: "09:02" },
      { label: "Worktree", value: "worktrees/nova" },
    ],
  },
  component: AgentCard,
  render: (args) => ({
    components: { AgentCard, Button },
    setup: () => ({ args }),
    template: `<div style="width: 360px"><AgentCard v-bind="args"><Button size="sm">Wake and ask</Button><Button size="sm" variant="ghost">Pause</Button></AgentCard></div>`,
  }),
  title: "Sidecar/AgentCard",
} satisfies Meta<typeof AgentCard>;

export default meta;

export const Playground: Story = {};
