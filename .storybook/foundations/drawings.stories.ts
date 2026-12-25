import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Page from "./drawings.vue";

const meta = {
  args: { theme: "dark" },
  component: Page,
  parameters: { docs: { disable: true }, layout: "padded" },
  render: (_, { globals }) => ({
    components: { Page },
    setup: () => ({ globals }),
    template: `<Page :theme="globals.theme" />`,
  }),
  title: "Foundations/Drawings",
} satisfies Meta<typeof Page>;

export default meta;

export const Drawings: StoryObj<typeof meta> = {};
