import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Disclosure from "./disclosure.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { count: 3, label: "Staged", open: true },
  component: Disclosure,
  render: (args) => ({
    components: { Disclosure },
    setup: () => ({ args }),
    template: `<div style="width: 320px"><Disclosure v-bind="args"><p style="margin: 0; padding: 4px 8px">app/components/menu.vue</p><p style="margin: 0; padding: 4px 8px">css/ink.css</p><p style="margin: 0; padding: 4px 8px">COMPONENTS.md</p></Disclosure></div>`,
  }),
  title: "Sidecar/Disclosure",
} satisfies Meta<typeof Disclosure>;

export default meta;

export const Playground: Story = {};

export const Folded: Story = { args: { open: false } };
