import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Page from "./tokens.vue";

const meta = {
  component: Page,
  parameters: { docs: { disable: true }, layout: "padded" },
  title: "Foundations/Tokens",
} satisfies Meta<typeof Page>;

export default meta;

export const Tokens: StoryObj<typeof meta> = {};
