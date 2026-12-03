import type { Meta, StoryObj } from "@storybook/vue3-vite";

import RosterRow from "./roster-row.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { name: "Nova", state: "working", title: "Contributor", activity: "Planning rate limiting", waiting: 1 },
  component: RosterRow,
  render: (args) => ({
    components: { RosterRow },
    setup: () => ({ args }),
    template: `<div style="width: 280px"><RosterRow v-bind="args" /></div>`,
  }),
  title: "Sidecar/RosterRow",
} satisfies Meta<typeof RosterRow>;

export default meta;

export const Playground: Story = {};
