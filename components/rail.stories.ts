import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Rail from "./rail.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    items: [
      { icon: "org", label: "Org", current: true },
      { icon: "board", label: "Board" },
    ],
    bottom: [{ icon: "terminal", label: "Terminal" }],
  },
  component: Rail,
  render: (args) => ({
    components: { Rail },
    setup: () => ({ args }),
    template: `<div style="height: 320px; display: flex; gap: 48px"><Rail v-bind="args" /><Rail label="Beside" :items="[{ icon: 'layers', label: 'Artifacts', count: 4 }]" /></div>`,
  }),
  title: "Frame/Rail",
} satisfies Meta<typeof Rail>;

export default meta;

export const Playground: Story = {};
