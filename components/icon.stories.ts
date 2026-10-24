import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Bell, Sparkles, Star, Zap } from "@lucide/vue";

import Icon from "./icon.vue";

const SIZES = ["xs", "sm", "base", "md", "lg", "xl"] as const;

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    icon: { control: false },
    size: { control: "inline-radio", options: SIZES },
  },
  args: { icon: Sparkles, size: "md" },
  component: Icon,
  title: "UI/Icon",
} satisfies Meta<typeof Icon>;

export default meta;

export const Playground: Story = {};

export const Sizes: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Icon },
    setup: () => ({ icons: [Star, Zap, Bell], sizes: SIZES }),
    template: `<div class="flex items-end gap-6">
      <div v-for="s in sizes" :key="s" class="flex flex-col items-center gap-2">
        <div class="text-fg flex items-center gap-3">
          <Icon v-for="(i, n) in icons" :key="n" :icon="i" :size="s" />
        </div>
        <span class="typo-mono-micro text-muted">{{ s }}</span>
      </div>
    </div>`,
  }),
};
