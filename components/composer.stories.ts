import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Composer from "./composer.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { attach: true, hint: "↵ to send", placeholder: "Hand something over, or ask" },
  component: Composer,
  render: (args) => ({
    components: { Composer },
    setup: () => ({ args }),
    template: `<div style="width: 560px"><Composer v-bind="args" /></div>`,
  }),
  title: "Input/Composer",
} satisfies Meta<typeof Composer>;

export default meta;

export const Playground: Story = {};
