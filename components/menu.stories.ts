import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Menu from "./menu.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    label: "Nova",
    open: true,
    items: [
      { id: "wake", label: "Wake and ask", kbd: "W" },
      { id: "pause", label: "Pause" },
      { separator: true },
      { id: "delete", label: "Delete agent", danger: true },
    ],
  },
  component: Menu,
  render: (args) => ({
    components: { Menu },
    setup: () => ({ args }),
    template: `<div style="height: 220px"><Menu v-bind="args" /></div>`,
  }),
  title: "Overlays/Menu",
} satisfies Meta<typeof Menu>;

export default meta;

export const Playground: Story = {};
