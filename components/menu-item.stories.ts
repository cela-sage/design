import type { ComponentPropsAndSlots, Meta, StoryObj } from "@storybook/vue3-vite";

import { ArrowDownWideNarrow, Bell, Clock, Layers, Settings, Trash2 } from "@lucide/vue";
import { ref } from "vue";

import MenuItem from "./menu-item.vue";

const TONES = ["neutral", "destructive"] as const;

type MenuItemArgs = ComponentPropsAndSlots<typeof MenuItem> & { label: string };
type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    icon: { control: false },
    tone: { control: "inline-radio", options: TONES },
  },
  args: { ariaPressed: false, disabled: false, icon: Settings, label: "Settings", tone: "neutral" },
  component: MenuItem,
  render: (args) => ({
    components: { MenuItem },
    setup: () => ({ args }),
    template: `<div class="border-border bg-raised w-64 rounded-xl border p-1">
      <MenuItem :aria-pressed="args.ariaPressed" :disabled="args.disabled" :icon="args.icon" :tone="args.tone">
        {{ args.label }}
      </MenuItem>
    </div>`,
  }),
  title: "UI/MenuItem",
} satisfies Meta<MenuItemArgs>;

export default meta;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => ({
    components: { MenuItem },
    setup: () => ({ Settings, Trash2 }),
    template: `<div class="border-border bg-raised w-64 rounded-xl border p-1">
      <MenuItem :icon="Settings">neutral</MenuItem>
      <MenuItem :icon="Trash2" tone="destructive">destructive</MenuItem>
    </div>`,
  }),
};

export const States: Story = {
  render: () => ({
    components: { MenuItem },
    setup: () => ({ Bell, Layers, Settings }),
    template: `<div class="border-border bg-raised w-64 rounded-xl border p-1">
      <MenuItem :icon="Settings">Default</MenuItem>
      <MenuItem :aria-pressed="true" :icon="Bell">Checked</MenuItem>
      <MenuItem :icon="Layers" disabled>Disabled</MenuItem>
      <MenuItem :icon="Layers" to="#">As a link</MenuItem>
      <MenuItem>Without an icon</MenuItem>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { MenuItem },
    setup: () => ({
      ArrowDownWideNarrow,
      Clock,
      sort: ref("recent"),
      sorts: [
        { icon: Clock, label: "Most recent", value: "recent" },
        { icon: ArrowDownWideNarrow, label: "Most signals", value: "signals" },
      ],
      Trash2,
    }),
    template: `<div class="border-border bg-raised flex w-64 flex-col gap-0.5 rounded-xl border p-1">
      <span class="typo-eyebrow-sm text-muted px-2 pt-1.5 pb-1">Sort by</span>
      <MenuItem
        v-for="s in sorts"
        :key="s.value"
        :aria-pressed="sort === s.value"
        :icon="s.icon"
        @click="sort = s.value"
      >{{ s.label }}</MenuItem>
      <div class="bg-sunken my-1 h-px" />
      <MenuItem :icon="Trash2" tone="destructive">Archive thread</MenuItem>
    </div>`,
  }),
};
