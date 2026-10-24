import type { ComponentPropsAndSlots, Meta, StoryObj } from "@storybook/vue3-vite";

import Badge from "./badge.vue";

const TONES = ["neutral", "primary", "success", "warning", "error", "info", "ink"] as const;
const SIZES = ["sm", "xs"] as const;

type BadgeArgs = ComponentPropsAndSlots<typeof Badge> & { label: string };
type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    size: { control: "inline-radio", options: SIZES },
    tone: { control: "select", options: TONES },
  },
  args: { label: "Needs you", size: "sm", tone: "neutral" },
  component: Badge,
  render: (args) => ({
    components: { Badge },
    setup: () => ({ args }),
    template: `<Badge :size="args.size" :tone="args.tone">{{ args.label }}</Badge>`,
  }),
  title: "UI/Badge",
} satisfies Meta<BadgeArgs>;

export default meta;

export const Playground: Story = {};

export const Tones: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Badge },
    setup: () => ({ tones: TONES }),
    template: `<div class="flex flex-wrap items-center gap-2">
      <Badge v-for="t in tones" :key="t" :tone="t">{{ t }}</Badge>
    </div>`,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { Badge },
    setup: () => ({ sizes: SIZES }),
    template: `<div class="flex items-center gap-3">
      <Badge v-for="s in sizes" :key="s" :size="s" tone="primary">{{ s }}</Badge>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { Badge },
    template: `<div class="border-border bg-raised flex w-80 items-center justify-between gap-3 rounded-xl border px-4 py-3">
      <div class="min-w-0">
        <p class="typo-caption-strong text-fg truncate">Launch copy review</p>
        <p class="typo-meta text-muted">14 signals · 5h ago</p>
      </div>
      <Badge size="xs" tone="warning">Waiting</Badge>
    </div>`,
  }),
};
