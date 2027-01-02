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
    template: `<div style="height: 320px; display: flex; gap: 48px"><Rail v-bind="args" /><Rail label="Beside" side="right" :items="[{ icon: 'layers', label: 'Artifacts', count: 4, current: true }, { icon: 'fileDiff', label: 'Review', count: 2 }, { icon: 'folder', label: 'Files' }, { icon: 'history', label: 'History' }]" /></div>`,
  }),
  title: "Frame/Rail",
} satisfies Meta<typeof Rail>;

export default meta;

export const Playground: Story = {};

export const Named: Story = {
  args: {
    bottom: [],
    items: [
      { icon: "message", label: "Chats", kbd: "⌘1", needs: 4 },
      { icon: "board", label: "Board", kbd: "⌘2" },
      { icon: "code", label: "Code", kbd: "⌘3", current: true },
    ],
    named: true,
  },
  render: (args) => ({
    components: { Rail },
    setup: () => ({ args }),
    template: `<div style="height: 320px; display: flex"><Rail v-bind="args" /></div>`,
  }),
};
