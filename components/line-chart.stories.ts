import type { Meta, StoryObj } from "@storybook/vue3-vite";

import LineChart from "./line-chart.vue";

type Story = StoryObj<typeof meta>;

const FILLING = [0, 0.02, 0.05, 0.16, 0.22, 0.38, 0.47, 0.6, 0.74, 0.84, 0.93].map((y, step) => ({
  x: step * 0.082,
  y,
}));

const CALM = [0, 0.03, 0.1, 0.14, 0.2, 0.24].map((y, step) => ({ x: step * 0.09, y }));

const meta = {
  args: { ahead: { x: 0.88, y: 1 }, empty: 0.88, label: "5 hours, 93% used, runs out at 18:03", points: FILLING },
  component: LineChart,
  render: (args) => ({
    components: { LineChart },
    setup: () => ({ args }),
    template: `<LineChart v-bind="args" style="width: 268px" />`,
  }),
  title: "Sidecar/LineChart",
} satisfies Meta<typeof LineChart>;

export default meta;

export const Playground: Story = {};

export const BothThemes: Story = {
  parameters: { layout: "fullscreen" },
  render: () => ({
    components: { LineChart },
    setup: () => ({ calm: CALM, filling: FILLING, themes: ["dark", "light"] }),
    template: `<div style="display: flex">
  <div v-for="theme in themes" :key="theme" :data-theme="theme" style="display: grid; gap: 32px; padding: 32px; background: var(--canvas); color: var(--ink)">
    <LineChart :ahead="{ x: 1, y: 0.54 }" label="Week, 24% used" :points="calm" style="width: 268px" />
    <LineChart :ahead="{ x: 0.88, y: 1 }" :empty="0.88" label="5 hours, 93% used" :points="filling" style="width: 268px; color: var(--danger)" />
    <LineChart :ahead="{ x: 0.88, y: 1 }" :empty="0.88" label="5 hours, 93% used" :points="filling" style="width: 560px; height: 120px; color: var(--danger)" />
  </div>
</div>`,
  }),
};
