import type { Meta, StoryObj } from "@storybook/vue3-vite";

import CutText from "./cut-text.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { text: "fix(review): the branches popover opens under the Git head and as wide as it" },
  component: CutText,
  render: (args) => ({
    components: { CutText },
    setup: () => ({ args }),
    template: `<div style="display: flex; width: 220px; padding-top: 48px"><CutText v-bind="args" /></div>`,
  }),
  title: "Text/CutText",
} satisfies Meta<typeof CutText>;

export default meta;

export const Cut: Story = {};

export const Whole: Story = { args: { text: "main" } };
