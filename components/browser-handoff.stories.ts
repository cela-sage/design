import type { Meta, StoryObj } from "@storybook/vue3-vite";

import BrowserHandoff from "./browser-handoff.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { note: "Nothing opened? Reopen the link." },
  component: BrowserHandoff,
  render: (args) => ({
    components: { BrowserHandoff },
    setup: () => ({ args }),
    template: `<div style="width: 480px"><BrowserHandoff v-bind="args" /></div>`,
  }),
  title: "Assistant/BrowserHandoff",
} satisfies Meta<typeof BrowserHandoff>;

export default meta;

export const Playground: Story = {};
