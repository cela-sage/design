import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Shelf from "./shelf.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  component: Shelf,
  parameters: { layout: "fullscreen" },
  title: "Motion/Ink between screens",
} satisfies Meta<typeof Shelf>;

export default meta;

/** Open a fruit: its card grows into its page, the fruit flows to its new place, and its seeds come out of it. Close it and they go back in. */
export const Playground: Story = {};
