import type { Meta, StoryObj } from "@storybook/vue3-vite";

import CanvasSelection from "./selection.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { rect: { height: 120, left: 60, top: 40, width: 220 } },
  component: CanvasSelection,
  render: (args) => ({
    components: { CanvasSelection },
    setup: () => ({ args }),
    template: `<div class="bg-sunken relative h-56 w-96 overflow-hidden rounded-2xl">
      <CanvasSelection :rect="args.rect" />
    </div>`,
  }),
  title: "UI/CanvasSelection",
} satisfies Meta<typeof CanvasSelection>;

export default meta;

export const Playground: Story = {};

export const InContext: Story = {
  render: () => ({
    components: { CanvasSelection },
    setup: () => ({ rect: { height: 150, left: 24, top: 24, width: 250 } }),
    template: `<div class="bg-sunken relative h-64 w-[28rem] overflow-hidden rounded-2xl">
      <div class="bg-raised border-border absolute top-10 left-10 w-40 rounded-2xl border p-3">
        <p class="typo-caption-strong text-fg">Swept in</p>
      </div>
      <div class="bg-raised border-border absolute top-28 left-36 w-40 rounded-2xl border p-3">
        <p class="typo-caption-strong text-fg">Swept in</p>
      </div>
      <div class="bg-raised border-border absolute top-16 right-6 w-32 rounded-2xl border p-3">
        <p class="typo-caption-strong text-muted">Left out</p>
      </div>
      <CanvasSelection :rect="rect" />
    </div>`,
  }),
};
