import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import { BACKDROP } from "../../.storybook/backdrop";
import { VARIANTS } from "../surface.vue";
import CanvasZoom from "./zoom.vue";

const PILL_VARIANTS = ["raised", "card", "flat", "glass", "glass-liquid"] as const;

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: { variant: { control: "select", options: VARIANTS } },
  args: { variant: "raised", zoom: 1 },
  component: CanvasZoom,
  title: "UI/CanvasZoom",
} satisfies Meta<typeof CanvasZoom>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => ({
    components: { CanvasZoom },
    setup: () => ({ variants: PILL_VARIANTS }),
    template: `<div class="relative flex items-center gap-6 overflow-hidden rounded-2xl p-8">
      ${BACKDROP}
      <div v-for="v in variants" :key="v" class="relative flex flex-col items-center gap-2">
        <CanvasZoom :variant="v" :zoom="1" />
        <span class="typo-mono-micro text-fg">{{ v }}</span>
      </div>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { CanvasZoom },
    setup: () => {
      const zoom = ref(1);
      const step = (factor: number): void => {
        zoom.value = Math.min(2.5, Math.max(0.25, zoom.value * factor));
      };
      return { step, zoom };
    },
    template: `<div class="bg-sunken relative h-64 w-[28rem] overflow-hidden rounded-2xl">
      <div class="absolute inset-0 flex items-center justify-center">
        <div :style="{ transform: 'scale(' + zoom + ')' }" class="bg-raised border-border rounded-2xl border p-4 transition-transform">
          <p class="typo-caption-strong text-fg">A card on the plane</p>
        </div>
      </div>
      <div class="absolute right-3 bottom-3">
        <CanvasZoom :zoom="zoom" @reset="zoom = 1" @step="step" />
      </div>
    </div>`,
  }),
};
