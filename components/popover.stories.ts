import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Archive, Bell, Layers, MoreHorizontal, Settings } from "@lucide/vue";

import Button from "./button.vue";
import IconButton from "./icon-button.vue";
import MenuItem from "./menu-item.vue";
import Popover from "./popover.vue";
import Surface from "./surface.vue";

const PLACEMENTS = ["right", "top", "bottom", "left"] as const;
const MENU_ITEMS = [
  { icon: Settings, label: "Thread settings" },
  { icon: Layers, label: "Linked signals" },
  { icon: Bell, label: "Mute updates" },
];
const MENU_HEIGHT = 150;

const MENU = `<template #default="{ close }">
        <div class="p-1">
          <MenuItem v-for="i in items" :key="i.label" :icon="i.icon" @click="close">{{ i.label }}</MenuItem>
        </div>
      </template>`;

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: { placement: { control: "inline-radio", options: PLACEMENTS } },
  args: { estimatedHeight: MENU_HEIGHT, offset: 8, placement: "right", width: "w-64" },
  component: Popover,
  render: (args) => ({
    components: { Button, MenuItem, Popover },
    setup: () => ({ args, items: MENU_ITEMS }),
    template: `<div class="w-40">
      <Popover v-bind="args">
        <template #trigger="{ open }">
          <Button variant="secondary">{{ open ? "Close menu" : "Open menu" }}</Button>
        </template>
        ${MENU}
      </Popover>
    </div>`,
  }),
  title: "UI/Popover",
} satisfies Meta<typeof Popover>;

export default meta;

export const Playground: Story = {};

export const Placements: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Button, MenuItem, Popover },
    setup: () => ({ height: MENU_HEIGHT, items: MENU_ITEMS, placements: PLACEMENTS }),
    template: `<div class="flex min-h-[520px] items-center justify-around">
      <div v-for="p in placements" :key="p" class="flex w-40 flex-col items-start gap-2">
        <Popover :estimated-height="height" :placement="p">
          <template #trigger><Button variant="secondary">{{ p }}</Button></template>
          ${MENU}
        </Popover>
        <span class="typo-mono-micro text-subtle">placement="{{ p }}"</span>
      </div>
    </div>`,
  }),
};

export const States: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Button, MenuItem, Popover },
    setup: () => ({ height: MENU_HEIGHT, items: MENU_ITEMS }),
    template: `<div class="flex min-h-[420px] items-center justify-around">
      <div class="flex w-40 flex-col items-start gap-2">
        <Popover :estimated-height="height" placement="bottom">
          <template #trigger><Button variant="secondary">Default</Button></template>
          ${MENU}
        </Popover>
        <span class="typo-mono-micro text-subtle">w-64, offset 8</span>
      </div>
      <div class="flex w-40 flex-col items-start gap-2">
        <Popover :estimated-height="height" placement="bottom" width="w-80">
          <template #trigger><Button variant="secondary">Wide</Button></template>
          ${MENU}
        </Popover>
        <span class="typo-mono-micro text-subtle">width="w-80"</span>
      </div>
      <div class="flex w-40 flex-col items-start gap-2">
        <Popover :estimated-height="height" :offset="24" placement="bottom">
          <template #trigger><Button variant="secondary">Detached</Button></template>
          ${MENU}
        </Popover>
        <span class="typo-mono-micro text-subtle">:offset="24"</span>
      </div>
    </div>`,
  }),
};

export const InContext: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { IconButton, MenuItem, Popover, Surface },
    setup: () => ({ Archive, items: MENU_ITEMS, MoreHorizontal }),
    template: `<div class="flex min-h-[420px] items-start justify-center pt-24">
      <Surface class="w-96" variant="card">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="typo-subheading text-fg">Launch copy review</p>
            <p class="typo-meta text-muted mt-1">14 signals · 3 people · 5h ago</p>
          </div>
          <Popover :estimated-height="190" placement="bottom" width="w-56">
            <template #trigger>
              <IconButton :icon="MoreHorizontal" label="Thread actions" size="sm" />
            </template>
            <template #default="{ close }">
              <div class="p-1">
                <MenuItem v-for="i in items" :key="i.label" :icon="i.icon" @click="close">{{ i.label }}</MenuItem>
                <div class="bg-sunken my-1 h-px" />
                <MenuItem :icon="Archive" tone="destructive" @click="close">Archive thread</MenuItem>
              </div>
            </template>
          </Popover>
        </div>
      </Surface>
    </div>`,
  }),
};
