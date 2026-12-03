import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Page from "./icons.vue";

const meta = {
  component: Page,
  parameters: { docs: { disable: true }, layout: "padded" },
  title: "Foundations/Icons",
} satisfies Meta<typeof Page>;

export default meta;

export const Icons: StoryObj<typeof meta> = {};
