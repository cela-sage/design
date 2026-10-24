import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Avatar from "./avatar.vue";

const VARIANTS = ["primary", "secondary", "soft", "neutral", "none"] as const;
const SIZES = ["xs", "sm", "md", "lg"] as const;
const PHOTO = "https://github.com/cela-sage.png?size=96";

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    size: { control: "inline-radio", options: SIZES },
    variant: { control: "inline-radio", options: VARIANTS },
  },
  args: { initials: "MD", interactive: false, online: false, size: "md", variant: "primary" },
  component: Avatar,
  title: "UI/Avatar",
} satisfies Meta<typeof Avatar>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => ({
    components: { Avatar },
    setup: () => ({ variants: VARIANTS }),
    template: `<div class="flex items-center gap-4">
      <div v-for="v in variants" :key="v" class="flex flex-col items-center gap-1.5">
        <Avatar :variant="v" initials="AB" />
        <span class="typo-mono-micro text-muted">{{ v }}</span>
      </div>
    </div>`,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { Avatar },
    setup: () => ({ sizes: SIZES }),
    template: `<div class="flex items-end gap-4">
      <div v-for="s in sizes" :key="s" class="flex flex-col items-center gap-1.5">
        <Avatar :size="s" initials="MD" />
        <span class="typo-mono-micro text-muted">{{ s }}</span>
      </div>
    </div>`,
  }),
};

export const States: Story = {
  render: () => ({
    components: { Avatar },
    setup: () => ({ photo: PHOTO }),
    template: `<div class="flex items-end gap-6">
      <div class="flex flex-col items-center gap-1.5">
        <Avatar initials="MD" online size="lg" />
        <span class="typo-mono-micro text-muted">online</span>
      </div>
      <div class="flex flex-col items-center gap-1.5">
        <Avatar :src="photo" initials="MD" online size="lg" />
        <span class="typo-mono-micro text-muted">photo</span>
      </div>
      <div class="flex flex-col items-center gap-1.5">
        <Avatar initials="MD" size="lg" src="https://example.invalid/avatar.png" />
        <span class="typo-mono-micro text-muted">broken src</span>
      </div>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { Avatar },
    setup: () => ({
      people: [
        { initials: "MD", name: "the user", online: true, variant: "primary" },
        { initials: "AN", name: "Anna", online: false, variant: "soft" },
        { initials: "?", name: "Unknown sender", online: false, variant: "neutral" },
      ],
    }),
    template: `<div class="border-border bg-raised flex w-72 flex-col gap-1 rounded-xl border p-2">
      <div v-for="p in people" :key="p.name" class="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
        <Avatar :initials="p.initials" :online="p.online" :variant="p.variant" size="sm" />
        <span class="typo-caption-strong text-fg">{{ p.name }}</span>
      </div>
    </div>`,
  }),
};
