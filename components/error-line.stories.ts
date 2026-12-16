import type { Meta, StoryObj } from "@storybook/vue3-vite";

import ErrorLine from "./error-line.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { text: "This conversation isn't running and didn't wake, so it never got the message" },
  component: ErrorLine,
  title: "Feedback/ErrorLine",
} satisfies Meta<typeof ErrorLine>;

export default meta;

export const Playground: Story = {};

export const WithNextStep: Story = {
  args: { text: "The command didn't start. Press Run again once the conversation is online." },
};
