import type { Meta, StoryObj } from "@storybook/vue3-vite";

import TitleBar from "./title-bar.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { project: "sidecar", run: "pnpm check", needs: 2 },
  component: TitleBar,
  render: (args) => ({
    components: { TitleBar },
    setup: () => ({ args }),
    template: `<div style="width: 960px"><TitleBar v-bind="args" /></div>`,
  }),
  title: "Frame/TitleBar",
} satisfies Meta<typeof TitleBar>;

export default meta;

export const Playground: Story = {};
