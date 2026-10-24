import type { ComponentPropsAndSlots, Meta, StoryObj } from "@storybook/vue3-vite";

import { Plus, Send, Trash2 } from "@lucide/vue";

import Button from "./button.vue";

const VARIANTS = ["primary", "secondary", "outline", "ghost", "destructive", "link"] as const;
const SIZES = ["sm", "xs"] as const;
const TONES = ["neutral", "destructive"] as const;

type ButtonArgs = ComponentPropsAndSlots<typeof Button> & { label: string };
type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    icon: { control: false },
    size: { control: "inline-radio", options: SIZES },
    tone: { control: "inline-radio", options: TONES },
    variant: { control: "select", options: VARIANTS },
  },
  args: { disabled: false, label: "Send draft", size: "sm", tone: "neutral", variant: "primary" },
  component: Button,
  render: (args) => ({
    components: { Button },
    setup: () => ({ args }),
    template: `<Button :disabled="args.disabled" :size="args.size" :tone="args.tone" :variant="args.variant">{{ args.label }}</Button>`,
  }),
  title: "UI/Button",
} satisfies Meta<ButtonArgs>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Button },
    setup: () => ({ variants: VARIANTS }),
    template: `<div class="flex flex-wrap items-center gap-3">
      <Button v-for="v in variants" :key="v" :variant="v">{{ v }}</Button>
    </div>`,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { Button },
    setup: () => ({ Send, sizes: SIZES }),
    template: `<div class="flex items-center gap-3">
      <Button v-for="s in sizes" :key="s" :icon="Send" :size="s">{{ s }}</Button>
    </div>`,
  }),
};

export const Tones: Story = {
  render: () => ({
    components: { Button },
    setup: () => ({ tones: TONES }),
    template: `<div class="flex flex-col gap-3">
      <div v-for="t in tones" :key="t" class="flex items-center gap-3">
        <span class="typo-mono-micro text-muted w-20">{{ t }}</span>
        <Button :tone="t" variant="outline">Reject</Button>
        <Button :tone="t" variant="ghost">Reject</Button>
      </div>
    </div>`,
  }),
};

export const States: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Button },
    setup: () => ({ Plus }),
    template: `<div class="flex flex-wrap items-center gap-3">
      <Button :icon="Plus">With icon</Button>
      <Button disabled>Disabled</Button>
      <Button aria-disabled="true" data-tip="Connect Gmail first">aria-disabled</Button>
      <Button to="#" variant="outline">As a link</Button>
      <Button disabled to="#" variant="outline">Disabled link</Button>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { Button },
    setup: () => ({ Send, Trash2 }),
    template: `<div class="border-border bg-raised flex w-96 flex-col gap-4 rounded-2xl border p-5">
      <div>
        <p class="typo-subheading text-fg">Send the pricing reply?</p>
        <p class="typo-caption text-muted mt-1">Cela drafted it from the thread with Anna.</p>
      </div>
      <div class="flex items-center justify-between">
        <Button :icon="Trash2" tone="destructive" variant="ghost">Discard</Button>
        <div class="flex items-center gap-2">
          <Button variant="outline">Edit</Button>
          <Button :icon="Send">Send</Button>
        </div>
      </div>
    </div>`,
  }),
};
