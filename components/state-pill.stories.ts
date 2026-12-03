import type { Meta, StoryObj } from "@storybook/vue3-vite";

import StatePill from "./state-pill.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { state: "working" },
  component: StatePill,
  title: "Status/StatePill",
} satisfies Meta<typeof StatePill>;

export default meta;

export const Playground: Story = {};

export const States: Story = {
  render: () => ({
    components: { StatePill },
    template: `<div class="ink-stage"><StatePill state="idle" /><StatePill state="working" /><StatePill state="thinking" /><StatePill state="needs" /><StatePill state="blocked" /><StatePill state="done" /><StatePill state="error" /></div>`,
  }),
};
