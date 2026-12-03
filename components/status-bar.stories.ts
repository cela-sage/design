import type { Meta, StoryObj } from "@storybook/vue3-vite";

import StatusBar from "./status-bar.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { usage: 13 },
  component: StatusBar,
  render: (args) => ({
    components: { StatusBar },
    setup: () => ({ args }),
    template: `<div style="width: 720px"><StatusBar v-bind="args" /></div>`,
  }),
  title: "Frame/StatusBar",
} satisfies Meta<typeof StatusBar>;

export default meta;

export const Playground: Story = {};
