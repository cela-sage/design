import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Pear from "./pear.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: { now: { control: { max: 2.1, min: 0, step: 0.02, type: "range" } } },
  component: Pear,
  parameters: { layout: "fullscreen" },
  title: "Motion/A film of your own",
} satisfies Meta<typeof Pear>;

export default meta;

/** The smallest whole film: drops that fall, join, ring and become something, then hand over to the real thing. FILM.md goes through it line by line. */
export const Playground: Story = {};

/** `clock="frame"`: drag `now` to look at any moment while you draw one. */
export const Frame: Story = { args: { clock: "frame", now: 0.8 } };
