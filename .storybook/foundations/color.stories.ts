import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Page from "./color.vue";

const meta = {
  component: Page,
  parameters: { docs: { disable: true }, layout: "padded" },
  title: "Foundations/Color",
} satisfies Meta<typeof Page>;

export default meta;

export const Color: StoryObj<typeof meta> = {};
