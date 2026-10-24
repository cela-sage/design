import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Check, MoreHorizontal, Pin, Settings, Sparkles, Trash2 } from "@lucide/vue";
import { ref } from "vue";

import IconButton from "./icon-button.vue";

const TONES = ["neutral", "primary", "success", "destructive"] as const;
const SIZES = ["xs", "sm", "md"] as const;
const VARIANTS = ["ghost", "filled"] as const;
const ICONS = { destructive: Trash2, neutral: Settings, primary: Sparkles, success: Check };

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    icon: { control: false },
    iconSize: { control: "inline-radio", options: ["xs", "sm", "md", "xl"] },
    size: { control: "inline-radio", options: SIZES },
    tone: { control: "inline-radio", options: TONES },
    variant: { control: "inline-radio", options: VARIANTS },
  },
  args: { disabled: false, icon: Settings, label: "Settings", size: "sm", tone: "neutral", variant: "ghost" },
  component: IconButton,
  title: "UI/IconButton",
} satisfies Meta<typeof IconButton>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { IconButton },
    setup: () => ({ icons: ICONS, tones: TONES, variants: VARIANTS }),
    template: `<div class="flex flex-col gap-4">
      <div v-for="vr in variants" :key="vr" class="flex items-center gap-3">
        <span class="typo-mono-micro text-muted w-12">{{ vr }}</span>
        <IconButton v-for="t in tones" :key="t" :icon="icons[t]" :label="t" :tone="t" :variant="vr" />
      </div>
    </div>`,
  }),
};

export const Tones: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { IconButton },
    setup: () => ({ icons: ICONS, tones: TONES }),
    template: `<div class="flex items-center gap-3">
      <div v-for="t in tones" :key="t" class="flex flex-col items-center gap-1.5">
        <IconButton :icon="icons[t]" :label="t" :tone="t" />
        <span class="typo-mono-micro text-muted">{{ t }}</span>
      </div>
    </div>`,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { IconButton },
    setup: () => ({ MoreHorizontal, sizes: SIZES }),
    template: `<div class="flex items-end gap-3">
      <div v-for="s in sizes" :key="s" class="flex flex-col items-center gap-1.5">
        <IconButton :icon="MoreHorizontal" :size="s" label="More" />
        <span class="typo-mono-micro text-muted">{{ s }}</span>
      </div>
    </div>`,
  }),
};

export const States: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { IconButton },
    setup: () => ({ icons: ICONS, Pin, pinned: ref(true), Settings, tones: TONES, Trash2, variants: VARIANTS }),
    template: `<div class="flex flex-col gap-4">
      <div v-for="vr in variants" :key="vr" class="flex items-center gap-3">
        <span class="typo-mono-micro text-muted w-12">{{ vr }}</span>
        <IconButton :icon="Settings" :variant="vr" label="Settings" />
        <IconButton :icon="Settings" :variant="vr" disabled label="Disabled" />
        <IconButton :icon="Trash2" :variant="vr" href="#" label="As a link" />
        <IconButton :icon="Trash2" :variant="vr" disabled href="#" label="Disabled link" />
      </div>
      <div class="flex items-center gap-3">
        <span class="typo-mono-micro text-muted w-12">toggle</span>
        <IconButton
          v-for="t in tones"
          :key="t"
          :aria-pressed="pinned"
          :icon="icons[t]"
          :label="t"
          :tone="t"
          @click="pinned = !pinned"
        />
      </div>
      <p class="typo-caption text-muted max-w-md">
        A toggle passes <code>aria-pressed</code> and gets its tone's on state. The link
        branch has no <code>:disabled</code>, so its dimmed state rides on <code>aria-disabled</code>.
      </p>
    </div>`,
  }),
};

export const InContext: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { IconButton },
    setup: () => ({ MoreHorizontal, Pin, pinned: ref(false), Settings, sizes: SIZES, Sparkles, Trash2 }),
    template: `<div class="flex flex-col gap-6">
      <div class="flex flex-col gap-4">
        <div v-for="s in sizes" :key="s" class="flex items-center gap-3">
          <span class="typo-mono-micro text-muted w-12">{{ s }}</span>
          <IconButton :icon="Sparkles" :size="s" label="Summarize" tone="primary" variant="filled">
            Summarize
          </IconButton>
          <IconButton :icon="Settings" :size="s" label="Settings">Settings</IconButton>
          <IconButton :icon="Trash2" :size="s" label="Delete" tone="destructive">Delete</IconButton>
        </div>
      </div>
      <div class="border-border bg-raised flex w-96 items-center justify-between rounded-xl border px-3 py-2">
        <span class="typo-caption-strong text-fg">Launch copy review</span>
        <div class="flex items-center gap-0.5">
          <IconButton
            :aria-pressed="pinned"
            :icon="Pin"
            :label="pinned ? 'Unpin' : 'Pin'"
            size="xs"
            tone="primary"
            @click="pinned = !pinned"
          />
          <IconButton :icon="MoreHorizontal" label="Thread actions" size="xs" />
        </div>
      </div>
    </div>`,
  }),
};
