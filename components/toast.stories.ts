import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Toast from "./toast.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { actionLabel: "Undo", dismissible: true },
  component: Toast,
  render: (args) => ({
    components: { Toast },
    setup: () => ({ args }),
    template: `<Toast v-bind="args">Asked Nova to send the brief</Toast>`,
  }),
  title: "Overlays/Toast",
} satisfies Meta<typeof Toast>;

export default meta;

export const Playground: Story = {};
