import type { Meta, StoryObj } from "@storybook/vue3-vite";

import StatePill from "./state-pill.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { state: "working", color: "teal" },
  component: StatePill,
  title: "Status/StatePill",
} satisfies Meta<typeof StatePill>;

export default meta;

export const Playground: Story = {};

export const States: Story = {
  render: () => ({
    components: { StatePill },
    template: `<div class="ink-stage"><StatePill state="needs" /><StatePill state="error" /><StatePill color="teal" state="working" /><StatePill color="teal" state="thinking" /><StatePill state="blocked" /><StatePill state="done" /><StatePill seen state="done" /><StatePill state="idle" /></div>`,
  }),
};

export const Live: Story = {
  render: () => ({
    components: { StatePill },
    template: `<div class="ink-stage" style="flex-direction: column; align-items: flex-start"><div v-for="s in ['working', 'thinking']" :key="s" style="display: flex; gap: 12px"><StatePill v-for="c in ['amber', 'lime', 'teal', 'sky', 'iris', 'violet', 'pink', 'ink']" :key="c" :color="c" :state="s" /></div></div>`,
  }),
};
