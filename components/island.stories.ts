import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Activity, CheckSquare, FileText, LayoutDashboard, Network, Pin, Sparkles } from "@lucide/vue";
import { ref } from "vue";

import { BACKDROP } from "../.storybook/backdrop";
import Avatar from "./avatar.vue";
import IconButton from "./icon-button.vue";
import Icon from "./icon.vue";
import Island from "./island.vue";
import MenuItem from "./menu-item.vue";

const GLASSES = ["liquid", "default", "none"] as const;
const POSITIONS = ["tl", "t", "tr", "l", "tr-stacked", "r", "bl", "b", "br"] as const;

const SCOPE = {
  items: [
    { icon: LayoutDashboard, label: "Your Work Today" },
    { icon: Network, label: "Memory" },
    { icon: CheckSquare, label: "Needs You" },
    { icon: FileText, label: "Reports" },
    { icon: Activity, label: "Activity" },
  ],
  LayoutDashboard,
  Pin,
};

const NAV_BODY = `<template #default="{ expanded, toggle, open: pinned }">
      <div v-if="!expanded" key="collapsed" class="flex h-12 items-center gap-2.5 px-3">
        <Icon :icon="LayoutDashboard" class="text-primary" size="lg" />
        <span class="typo-caption-strong text-fg whitespace-nowrap">Your Work Today</span>
      </div>
      <nav v-else key="expanded" class="flex w-56 flex-col gap-0.5 p-2">
        <div class="flex items-center justify-between py-1 pr-1 pl-2">
          <span class="typo-eyebrow-sm text-muted">Navigate</span>
          <IconButton :aria-pressed="pinned" :icon="Pin" :label="pinned ? 'Unpin' : 'Pin'" size="xs" tone="primary" @click="toggle" />
        </div>
        <MenuItem v-for="i in items" :key="i.label" :icon="i.icon">{{ i.label }}</MenuItem>
      </nav>
    </template>`;

const label = (text: string): string =>
  `<span class="typo-mono-micro text-fg block px-3 py-2.5 whitespace-nowrap">${text}</span>`;

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    glass: { control: "inline-radio", options: GLASSES },
    position: { control: "select", options: POSITIONS },
  },
  args: { dismissOnOutsideClick: false, glass: "liquid", hover: true, inline: false, position: "tl" },
  component: Island,
  parameters: { layout: "padded" },
  render: (args) => ({
    components: { Icon, IconButton, Island, MenuItem },
    setup: () => ({ ...SCOPE, args }),
    template: `<div class="bg-canvas border-border relative h-[420px] w-full overflow-hidden rounded-2xl border">
      ${BACKDROP}
      <Island v-bind="args">${NAV_BODY}</Island>
    </div>`,
  }),
  title: "UI/Island",
} satisfies Meta<typeof Island>;

export default meta;

export const Playground: Story = {};

export const Glasses: Story = {
  render: () => ({
    components: { Island },
    setup: () => ({ glasses: GLASSES }),
    template: `<div class="bg-canvas border-border relative flex h-56 items-center justify-around overflow-hidden rounded-2xl border">
      ${BACKDROP}
      <div v-for="g in glasses" :key="g" class="relative z-10 flex flex-col items-center gap-2">
        <Island :glass="g" :hover="false" inline>${label("{{ g }}")}</Island>
        <span class="typo-mono-micro text-subtle">glass="{{ g }}"</span>
      </div>
    </div>`,
  }),
};

export const Positions: Story = {
  render: () => ({
    components: { Island },
    setup: () => ({ positions: POSITIONS }),
    template: `<div class="grid grid-cols-3 gap-4">
      <div v-for="p in positions" :key="p" class="bg-canvas border-border relative h-40 overflow-hidden rounded-xl border">
        <Island :hover="false" :position="p" glass="default">${label("{{ p }}")}</Island>
      </div>
    </div>`,
  }),
};

export const States: Story = {
  render: () => ({
    components: { Icon, IconButton, Island, MenuItem },
    setup: () => ({ ...SCOPE, dismissable: ref(true), pinned: ref(true) }),
    template: `<div class="bg-canvas border-border relative grid h-80 grid-cols-3 items-start gap-4 overflow-hidden rounded-2xl border p-4">
      ${BACKDROP}
      <div class="relative z-10 flex flex-col items-start gap-2">
        <Island inline>${NAV_BODY}</Island>
        <span class="typo-mono-micro text-subtle">hover, expands on pointer intent</span>
      </div>
      <div class="relative z-10 flex flex-col items-start gap-2">
        <Island v-model:open="pinned" :hover="false" inline>${NAV_BODY}</Island>
        <span class="typo-mono-micro text-subtle">:hover="false" and open, pinned</span>
      </div>
      <div class="relative z-10 flex flex-col items-start gap-2">
        <Island v-model:open="dismissable" dismiss-on-outside-click inline>${NAV_BODY}</Island>
        <span class="typo-mono-micro text-subtle">dismiss-on-outside-click, click the canvas</span>
      </div>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { Avatar, Icon, IconButton, Island, MenuItem },
    setup: () => ({ ...SCOPE, Sparkles }),
    template: `<div class="bg-canvas border-border relative h-[460px] w-full overflow-hidden rounded-2xl border">
      ${BACKDROP}

      <Island position="tl">${NAV_BODY}</Island>

      <div class="border-border-strong text-subtle typo-mono-micro absolute top-4 right-4 z-20 rounded-3xl border border-dashed px-3 py-2.5">
        tr, reserved and empty
      </div>

      <Island :hover="false" position="bl">
        <div class="flex h-12 items-center gap-2.5 px-2.5">
          <Avatar initials="MD" size="sm" />
          <span class="typo-caption-strong text-fg whitespace-nowrap">the user</span>
        </div>
      </Island>

      <Island :hover="false" position="br">
        <div class="text-primary flex size-12 items-center justify-center">
          <Icon :icon="Sparkles" size="xl" />
        </div>
      </Island>
    </div>`,
  }),
};
