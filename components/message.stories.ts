import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Message from "./message.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { name: "Nova", state: "idle", time: "09:27" },
  component: Message,
  render: (args) => ({
    components: { Message },
    setup: () => ({ args }),
    template: `<div style="width: 560px"><Message v-bind="args">I limited sign-in to five tries. The sixth locks the account for 15 minutes.</Message></div>`,
  }),
  title: "Sidecar/Message",
} satisfies Meta<typeof Message>;

export default meta;

export const Playground: Story = {};

export const AConversation: Story = {
  render: () => ({
    components: { Message },
    template: `<div style="width: 560px; display: flex; flex-direction: column; gap: 16px"><Message from="person" name="the user D" time="09:20">Can a locked account still reset its password?</Message><Message name="Nova" time="09:27">Yes. The lock only covers sign-in, so the reset link keeps working.</Message><Message from="event">Nova went back to work</Message></div>`,
  }),
};
