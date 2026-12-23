import type { Meta, StoryObj } from "@storybook/vue3-vite";

import OneWindow from "./one-window.vue";

const meta = {
  component: OneWindow,
  parameters: { layout: "fullscreen" },
  title: "Motion/One window",
} satisfies Meta<typeof OneWindow>;

export default meta;

/** Every project, one project, one ticket: press a card and it grows into what it opens, Esc folds it back. The prompt stays where it is throughout, and ⌘K opens what it needs out of its top edge. */
export const Playground: StoryObj<typeof meta> = {};
