import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Kinetic from "./kinetic.vue";
import Scene from "./scene.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { at: 0.2, out: 2.6, text: "One card.\nOne answer." },
  component: Kinetic,
  render: (args) => ({
    components: { Kinetic, Scene },
    setup: () => ({ args }),
    template: `
      <Scene clock="loop" :length="3.4" style="width: 640px; text-align: center">
        <Kinetic v-bind="args" style="margin: 0; font-size: 56px; line-height: 60px; letter-spacing: -0.02em" />
      </Scene>`,
  }),
  title: "Motion/Kinetic",
} satisfies Meta<typeof Kinetic>;

export default meta;

export const Playground: Story = {};

/** A whole line rises as one piece. */
export const ByLine: Story = { args: { by: "line", stagger: 0.14 } };

/** One line replaces another in the same place: the first leaves upward as the second arrives from below. */
export const Replace: Story = {
  render: () => ({
    components: { Kinetic, Scene },
    template: `
      <Scene clock="loop" :length="5.4" style="display: grid; width: 640px; text-align: center; font-size: 56px; line-height: 60px; letter-spacing: -0.02em">
        <Kinetic :at="0.2" :out="1.8" text="One card." style="grid-area: 1 / 1; margin: 0" />
        <Kinetic :at="1.9" :out="3.5" text="One answer." style="grid-area: 1 / 1; margin: 0" />
        <Kinetic :at="3.6" :out="4.9" text="Back to work." style="grid-area: 1 / 1; margin: 0" />
      </Scene>`,
  }),
};
