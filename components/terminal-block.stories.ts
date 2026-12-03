import type { Meta, StoryObj } from "@storybook/vue3-vite";

import TerminalBlock from "./terminal-block.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    command: "pnpm check",
    exitCode: 0,
    duration: "42s",
    output: "lint ok\nstructure ok\nprettier ok\ntypes ok\nknip ok",
  },
  component: TerminalBlock,
  render: (args) => ({
    components: { TerminalBlock },
    setup: () => ({ args }),
    template: `<div style="width: 560px"><TerminalBlock v-bind="args" /></div>`,
  }),
  title: "Sidecar/TerminalBlock",
} satisfies Meta<typeof TerminalBlock>;

export default meta;

export const Playground: Story = {};
