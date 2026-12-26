import type { Meta, StoryObj } from "@storybook/vue3-vite";

import film from "../.storybook/film.mp4?inline";

import Player from "./player.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { label: "A drop of ink that crosses the screen", src: film },
  component: Player,
  render: (args) => ({
    components: { Player },
    setup: () => ({ args }),
    template: `<div style="width: 720px"><Player v-bind="args" /></div>`,
  }),
  title: "Motion/Player",
} satisfies Meta<typeof Player>;

export default meta;

export const Playground: Story = {};

/** It plays silently until it is asked for, and the button grows into the controls. */
export const Invite: Story = { args: { invite: "Watch with sound" } };
