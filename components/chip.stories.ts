import type { ComponentPropsAndSlots, Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import Chip from "./chip.vue";

const SIZES = ["sm", "xs"] as const;

type ChipArgs = ComponentPropsAndSlots<typeof Chip> & { label: string };
type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: { size: { control: "inline-radio", options: SIZES } },
  args: { count: 0, disabled: false, label: "Slack", selected: false, size: "sm" },
  component: Chip,
  render: (args) => ({
    components: { Chip },
    setup: () => ({ args }),
    template: `<Chip :count="args.count" :disabled="args.disabled" :selected="args.selected" :size="args.size">{{ args.label }}</Chip>`,
  }),
  title: "UI/Chip",
} satisfies Meta<ChipArgs>;

export default meta;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => ({
    components: { Chip },
    setup: () => ({ sizes: SIZES }),
    template: `<div class="flex items-center gap-3">
      <Chip v-for="s in sizes" :key="s" :count="4" :size="s">{{ s }}</Chip>
    </div>`,
  }),
};

export const States: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Chip },
    template: `<div class="flex flex-wrap items-center gap-2">
      <Chip>Default</Chip>
      <Chip selected>Selected</Chip>
      <Chip :count="12">With count</Chip>
      <Chip :count="0">Zero count hides</Chip>
      <Chip disabled>Disabled</Chip>
    </div>`,
  }),
};

export const InContext: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Chip },
    setup: () => {
      const sources = [
        { count: 8, label: "Slack" },
        { count: 3, label: "GitHub" },
        { count: 0, label: "Calendar" },
        { count: 21, label: "Gmail" },
      ];
      const picked = ref<string[]>(["GitHub"]);
      const toggle = (label: string): void => {
        picked.value = picked.value.includes(label)
          ? picked.value.filter((p) => p !== label)
          : [...picked.value, label];
      };
      return { picked, sources, toggle };
    },
    template: `<div class="flex flex-wrap items-center gap-2">
      <Chip
        v-for="s in sources"
        :key="s.label"
        :count="s.count"
        :selected="picked.includes(s.label)"
        @click="toggle(s.label)"
      >{{ s.label }}</Chip>
    </div>`,
  }),
};
