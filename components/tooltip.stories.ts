import type { Meta, StoryObj } from "@storybook/vue3-vite";

import IconButton from "./icon-button.vue";
import Tooltip from "./tooltip.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { label: "Comment on anything", kbd: "⌘⇧K", open: true },
  component: Tooltip,
  render: (args) => ({
    components: { IconButton, Tooltip },
    setup: () => ({ args }),
    template: `<div style="padding-top: 48px"><Tooltip v-bind="args"><IconButton icon="message" label="Comment" /></Tooltip></div>`,
  }),
  title: "Overlays/Tooltip",
} satisfies Meta<typeof Tooltip>;

export default meta;

export const Playground: Story = {};
