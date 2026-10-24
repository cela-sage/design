import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import CanvasItem, { CANVAS_ITEM_MAX_WIDTH, CANVAS_ITEM_MIN_WIDTH } from "./canvas-item.vue";
import Canvas from "./canvas.vue";
import Surface from "./surface.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    fixed: false,
    id: "card",
    maxWidth: CANVAS_ITEM_MAX_WIDTH,
    minWidth: CANVAS_ITEM_MIN_WIDTH,
    position: { x: 80, y: 60 },
  },
  component: CanvasItem,
  parameters: { layout: "fullscreen" },
  render: (args) => ({
    components: { Canvas, CanvasItem, Surface },
    setup: () => ({ args, position: ref(args.position), width: ref(280) }),
    template: `<div class="flex h-[30rem] flex-col gap-2 p-4">
      <Canvas class="min-h-0 flex-1 rounded-2xl">
        <CanvasItem
          :id="args.id"
          v-model:position="position"
          v-model:width="width"
          :fixed="args.fixed"
          :max-width="args.maxWidth"
          :min-width="args.minWidth"
        >
          <Surface variant="card">
            <p class="typo-caption-strong text-fg">Drag the body, resize from the right edge</p>
            <p class="typo-meta text-muted mt-1">The card's own min and max clamp the resize, and its height follows its content.</p>
          </Surface>
        </CanvasItem>
      </Canvas>
      <span class="typo-mono-micro text-subtle">position → {{ Math.round(position.x) }}, {{ Math.round(position.y) }} · width {{ width }}</span>
    </div>`,
  }),
  title: "UI/CanvasItem",
} satisfies Meta<typeof CanvasItem>;

export default meta;

export const Playground: Story = {};

export const States: Story = {
  render: () => ({
    components: { Canvas, CanvasItem, Surface },
    setup: () => ({
      fixed: ref({ x: 360, y: 60 }),
      resizable: ref({ x: 40, y: 60 }),
      selection: ref(["resizable"]),
      width: ref(260),
    }),
    template: `<div class="flex h-[30rem] flex-col gap-2 p-4">
      <Canvas v-model:selection="selection" class="min-h-0 flex-1 rounded-2xl">
        <CanvasItem id="resizable" v-model:position="resizable" v-model:width="width">
          <Surface variant="card">
            <p class="typo-caption-strong text-fg">selected, resizable</p>
            <p class="typo-meta text-muted mt-1">The ring and the handle show once it is selected.</p>
          </Surface>
        </CanvasItem>
        <CanvasItem id="fixed" v-model:position="fixed" class="w-56" fixed>
          <Surface variant="card">
            <p class="typo-caption-strong text-fg">fixed</p>
            <p class="typo-meta text-muted mt-1">No handle, its width comes from its own class.</p>
          </Surface>
        </CanvasItem>
      </Canvas>
    </div>`,
  }),
};
