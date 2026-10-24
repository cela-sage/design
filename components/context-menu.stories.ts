import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Copy, Pin, Scissors, Trash2 } from "@lucide/vue";
import { ref } from "vue";

import ContextMenu from "./context-menu.vue";
import MenuItem from "./menu-item.vue";

interface MenuHandle {
  close: () => void;
  openAt: (clientX: number, clientY: number) => void;
}

type Story = StoryObj<typeof meta>;

const meta = {
  args: { label: "Demo actions", width: "w-56" },
  component: ContextMenu,
  parameters: { layout: "fullscreen" },
  render: (args) => ({
    components: { ContextMenu, MenuItem },
    setup: () => {
      const menu = ref<MenuHandle>();
      const picked = ref("nothing yet");
      const open = (event: MouseEvent): void => {
        event.preventDefault();
        menu.value?.openAt(event.clientX, event.clientY);
      };
      return { args, Copy, menu, open, picked, Scissors, Trash2 };
    },
    template: `<div class="flex h-[32rem] flex-col gap-3 p-4">
      <div class="bg-sunken border-border flex flex-1 items-center justify-center rounded-2xl border" @contextmenu="open">
        <p class="typo-body text-muted max-w-sm text-center">
          Right-click anywhere in this panel. Near an edge the menu flips back over the pointer instead of running off-screen.
        </p>
      </div>
      <ContextMenu ref="menu" v-bind="args">
        <template #default="{ close }">
          <MenuItem :icon="Copy" role="menuitem" @click="picked = 'Copy'; close()">Copy</MenuItem>
          <MenuItem :icon="Scissors" role="menuitem" @click="picked = 'Cut'; close()">Cut</MenuItem>
          <MenuItem :icon="Trash2" role="menuitem" tone="destructive" @click="picked = 'Delete'; close()">Delete</MenuItem>
        </template>
      </ContextMenu>
      <span class="typo-mono-micro text-subtle">last action: {{ picked }}</span>
    </div>`,
  }),
  title: "UI/ContextMenu",
} satisfies Meta<typeof ContextMenu>;

export default meta;

export const Playground: Story = {};

export const InContext: Story = {
  render: () => ({
    components: { ContextMenu, MenuItem },
    setup: () => {
      const menu = ref<MenuHandle>();
      const target = ref<string>();
      const pinned = ref<string[]>([]);
      const threads = ["Launch copy review", "Q3 pricing", "Hiring loop for design"];
      const open = (event: MouseEvent, thread: string): void => {
        event.preventDefault();
        target.value = thread;
        menu.value?.openAt(event.clientX, event.clientY);
      };
      const togglePin = (): void => {
        const thread = target.value;
        if (!thread) return;
        pinned.value = pinned.value.includes(thread) ? pinned.value.filter((t) => t !== thread) : [...pinned.value, thread];
      };
      return { menu, open, Pin, pinned, target, threads, togglePin, Trash2 };
    },
    template: `<div class="flex h-[28rem] items-start justify-center p-10">
      <div class="border-border bg-raised flex w-96 flex-col gap-0.5 rounded-xl border p-1">
        <div
          v-for="t in threads"
          :key="t"
          class="typo-body text-fg flex items-center justify-between rounded-lg px-3 py-2 hover:bg-sunken"
          @contextmenu="open($event, t)"
        >
          <span>{{ t }}</span>
          <span v-if="pinned.includes(t)" class="typo-mono-micro text-primary">pinned</span>
        </div>
      </div>
      <ContextMenu ref="menu" label="Thread actions">
        <template #default="{ close }">
          <MenuItem :aria-pressed="!!target && pinned.includes(target)" :icon="Pin" role="menuitem" @click="togglePin(); close()">
            Pin to the top
          </MenuItem>
          <div class="bg-sunken my-1 h-px" />
          <MenuItem :icon="Trash2" role="menuitem" tone="destructive" @click="close()">Archive</MenuItem>
        </template>
      </ContextMenu>
    </div>`,
  }),
};
