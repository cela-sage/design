import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Send } from "@lucide/vue";
import { ref } from "vue";

import IconButton from "./icon-button.vue";
import Textarea from "./textarea.vue";

const VARIANTS = ["field", "bare"] as const;

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: { variant: { control: "inline-radio", options: VARIANTS } },
  args: {
    autoFit: false,
    disabled: false,
    invalid: false,
    placeholder: "Add context for Cela…",
    readonly: false,
    rows: 3,
    variant: "field",
  },
  component: Textarea,
  render: (args) => ({
    components: { Textarea },
    setup: () => ({ args, model: ref("") }),
    template: `<div class="w-80"><Textarea v-model="model" v-bind="args" /></div>`,
  }),
  title: "UI/Textarea",
} satisfies Meta<typeof Textarea>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => ({
    components: { Textarea },
    template: `<div class="flex w-80 flex-col gap-4">
      <Textarea :rows="3" placeholder="variant=&quot;field&quot;" />
      <div class="border-border bg-raised rounded-xl border px-3 py-2">
        <Textarea :rows="3" placeholder="variant=&quot;bare&quot;, the parent is the field" variant="bare" />
      </div>
    </div>`,
  }),
};

export const States: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Textarea },
    setup: () => ({
      filled: ref("Ship the pricing decision by Friday."),
      growing: ref("Type a few lines here.\nThe box grows with them,\nthen stops at four rows\nand scrolls."),
    }),
    template: `<div class="flex max-w-sm flex-col gap-4">
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">autoFit, maxRows 4</span>
        <Textarea v-model="growing" :max-rows="4" :rows="1" auto-fit />
      </label>
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">Filled</span>
        <Textarea v-model="filled" :rows="2" />
      </label>
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">Invalid</span>
        <Textarea :rows="2" invalid placeholder="Too short" />
      </label>
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">Read only</span>
        <Textarea :rows="2" model-value="Drafted by Cela, waiting on you." readonly />
      </label>
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">Disabled</span>
        <Textarea :rows="2" disabled placeholder="Can't edit this" />
      </label>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { IconButton, Textarea },
    setup: () => ({ draft: ref(""), Send }),
    template: `<div class="border-border bg-sunken flex w-96 items-end gap-2 rounded-2xl border px-3 py-2">
      <Textarea v-model="draft" :max-rows="6" :rows="1" auto-fit placeholder="Ask Cela anything…" variant="bare" />
      <IconButton :disabled="!draft" :icon="Send" label="Send" size="sm" tone="primary" variant="filled" />
    </div>`,
  }),
};
