import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Plus } from "@lucide/vue";
import { ref } from "vue";

import CanvasItem from "./canvas-item.vue";
import Canvas, { type CanvasMenuEvent, type CanvasPoint } from "./canvas.vue";
import ContextMenu from "./context-menu.vue";
import MenuItem from "./menu-item.vue";
import Surface from "./surface.vue";

interface MenuHandle {
  openAt: (clientX: number, clientY: number) => void;
}

const HELP = `Drag the background to marquee. Space-drag or middle-drag pans.
Shift-drag adds to the selection. Escape clears it.`;

type Story = StoryObj<typeof meta>;

const meta = {
  args: { zoomControl: true },
  component: Canvas,
  parameters: { layout: "fullscreen" },
  render: (args) => ({
    components: { Canvas, CanvasItem, Surface },
    setup: () => ({
      args,
      help: HELP,
      layout: ref({ note: { x: 420, y: 200 }, plan: { x: 80, y: 60 } }),
      selection: ref<string[]>([]),
      viewport: ref({ x: 0, y: 0, zoom: 1 }),
    }),
    template: `<div class="flex h-[36rem] flex-col gap-2 p-4">
      <Canvas
        v-model:selection="selection"
        v-model:viewport="viewport"
        :zoom-control="args.zoomControl"
        class="min-h-0 flex-1 rounded-2xl"
      >
        <CanvasItem id="plan" v-model:position="layout.plan" class="w-72">
          <Surface variant="card">
            <p class="typo-caption-strong text-fg">Drag me</p>
            <p class="typo-meta text-muted mt-1 whitespace-pre-line">{{ help }}</p>
          </Surface>
        </CanvasItem>
        <CanvasItem id="note" v-model:position="layout.note" class="w-64">
          <Surface variant="sunken">
            <p class="typo-meta text-fg">A second card, so overlap and z-order while dragging are visible.</p>
          </Surface>
        </CanvasItem>
      </Canvas>
      <span class="typo-mono-micro text-subtle">
        viewport → {{ Math.round(viewport.x) }}, {{ Math.round(viewport.y) }} ·
        {{ Math.round(viewport.zoom * 100) }}% · selected {{ selection.length }}
      </span>
    </div>`,
  }),
  title: "UI/Canvas",
} satisfies Meta<typeof Canvas>;

export default meta;

export const Playground: Story = {};

export const States: Story = {
  render: () => ({
    components: { Canvas, CanvasItem, Surface },
    setup: () => ({
      cards: ref(
        Array.from({ length: 6 }, (_, i) => ({
          id: `card-${i + 1}`,
          position: { x: 40 + (i % 3) * 240, y: 40 + Math.floor(i / 3) * 180 },
        })),
      ),
      selecting: ref(false),
      selection: ref<string[]>([]),
    }),
    template: `<div class="flex h-[36rem] flex-col gap-2 p-4">
      <Canvas v-model:selecting="selecting" v-model:selection="selection" class="min-h-0 flex-1 rounded-2xl">
        <CanvasItem v-for="card in cards" :id="card.id" :key="card.id" v-model:position="card.position" class="w-52">
          <Surface variant="card">
            <p class="typo-caption-strong text-fg">{{ card.id }}</p>
          </Surface>
        </CanvasItem>
      </Canvas>
      <span class="typo-mono-micro text-subtle">
        selected {{ selection.length }} of {{ cards.length }} · selecting {{ selecting }}
      </span>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { Canvas, CanvasItem, ContextMenu, MenuItem, Surface },
    setup: () => {
      const menu = ref<MenuHandle>();
      const notes = ref([{ id: "note-1", position: { x: 80, y: 80 } }]);
      let at: CanvasPoint = { x: 0, y: 0 };
      const onMenu = (event: CanvasMenuEvent): void => {
        at = event.plane;
        menu.value?.openAt(event.clientX, event.clientY);
      };
      const add = (): void => {
        notes.value = [...notes.value, { id: `note-${notes.value.length + 1}`, position: { ...at } }];
      };
      return { add, menu, notes, onMenu, Plus };
    },
    template: `<div class="flex h-[36rem] flex-col gap-2 p-4">
      <Canvas class="min-h-0 flex-1 rounded-2xl" @menu="onMenu">
        <CanvasItem v-for="note in notes" :id="note.id" :key="note.id" v-model:position="note.position" class="w-56">
          <Surface variant="card">
            <p class="typo-caption-strong text-fg">{{ note.id }}</p>
            <p class="typo-meta text-muted mt-1">Right-click empty canvas to drop another note where you clicked.</p>
          </Surface>
        </CanvasItem>
      </Canvas>
      <ContextMenu ref="menu" label="Canvas actions">
        <template #default="{ close }">
          <MenuItem :icon="Plus" role="menuitem" @click="add(); close()">Add a note here</MenuItem>
        </template>
      </ContextMenu>
    </div>`,
  }),
};
