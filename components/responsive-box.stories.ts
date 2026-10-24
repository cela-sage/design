import type { Meta, StoryObj } from "@storybook/vue3-vite";
import type { ConcreteComponent } from "vue";

import { ref } from "vue";

import Button from "./button.vue";
import GenericResponsiveBox from "./responsive-box.vue";

// A generic <script setup> compiles to a generic function, which Storybook's Component type rejects.
const ResponsiveBox = GenericResponsiveBox as unknown as ConcreteComponent;

const AXES = ["both", "height", "width"] as const;
const ORDERS = ["both", "width", "height"] as const;
const ANCHORS = [
  { anchorX: "start", anchorY: "start" },
  { anchorX: "end", anchorY: "start" },
  { anchorX: "start", anchorY: "end" },
  { anchorX: "end", anchorY: "end" },
];

const CONTENT = `<div v-if="big" key="big" class="w-80 p-4">
          <p class="typo-subheading text-fg">Expanded</p>
          <p class="typo-meta text-muted mt-1">The outer box tweens width and height, the child crossfades.</p>
        </div>
        <div v-else key="small" class="w-44 p-4">
          <p class="typo-caption-strong text-fg">Compact</p>
        </div>`;

const FRAME = "border-border flex h-44 w-[26rem] rounded-xl border border-dashed p-3";

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    anchorX: { control: "inline-radio", options: ["start", "end"] },
    anchorY: { control: "inline-radio", options: ["start", "end"] },
    axis: { control: "inline-radio", options: AXES },
    order: { control: "inline-radio", options: ORDERS },
  },
  args: { anchorX: "start", anchorY: "start", axis: "both", order: "both" },
  component: ResponsiveBox,
  parameters: { layout: "padded" },
  render: (args) => ({
    components: { Button, ResponsiveBox },
    setup: () => ({ args, big: ref(false), frame: FRAME, size: ref({ height: 0, width: 0 }) }),
    template: `<div class="flex flex-col items-start gap-4">
      <Button size="xs" variant="secondary" @click="big = !big">Toggle content</Button>
      <div :class="frame">
        <ResponsiveBox v-bind="args" class="cela-glass rounded-lg" @resize="size = $event">
          ${CONTENT}
        </ResponsiveBox>
      </div>
      <span class="typo-mono-micro text-subtle">@resize → {{ Math.round(size.width) }} × {{ Math.round(size.height) }}</span>
    </div>`,
  }),
  title: "UI/ResponsiveBox",
} satisfies Meta<typeof ResponsiveBox>;

export default meta;

export const Playground: Story = {};

export const Cases: Story = {
  render: () => ({
    components: { Button, ResponsiveBox },
    setup: () => ({ frame: FRAME, state: ref("compact") }),
    template: `<div class="flex flex-col items-start gap-4">
      <Button size="xs" variant="secondary" @click="state = state === 'compact' ? 'expanded' : 'compact'">
        Toggle case
      </Button>
      <div :class="frame">
        <ResponsiveBox :case="state" class="cela-glass rounded-lg">
          <template #compact>
            <div class="w-44 p-4"><p class="typo-caption-strong text-fg">compact</p></div>
          </template>
          <template #expanded>
            <div class="w-80 p-4">
              <p class="typo-subheading text-fg">expanded</p>
              <p class="typo-meta text-muted mt-1">Named cases crossfade while the box tweens to the new size.</p>
            </div>
          </template>
        </ResponsiveBox>
      </div>
      <span class="typo-mono-micro text-subtle">case picks the slot, so the children need no :key</span>
    </div>`,
  }),
};

export const Axes: Story = {
  render: () => ({
    components: { Button, ResponsiveBox },
    setup: () => ({ axes: AXES, big: ref(false), frame: FRAME }),
    template: `<div class="flex flex-col items-start gap-4">
      <Button size="xs" variant="secondary" @click="big = !big">Toggle content</Button>
      <div class="flex flex-wrap gap-8">
        <div v-for="a in axes" :key="a" class="flex flex-col gap-2">
          <div :class="frame">
            <ResponsiveBox :axis="a" class="cela-glass rounded-lg">${CONTENT}</ResponsiveBox>
          </div>
          <span class="typo-mono-micro text-subtle">axis="{{ a }}"</span>
        </div>
      </div>
    </div>`,
  }),
};

export const Orders: Story = {
  render: () => ({
    components: { Button, ResponsiveBox },
    setup: () => ({ big: ref(false), frame: FRAME, orders: ORDERS }),
    template: `<div class="flex flex-col items-start gap-4">
      <Button size="xs" variant="secondary" @click="big = !big">Toggle content</Button>
      <div class="flex flex-wrap gap-8">
        <div v-for="o in orders" :key="o" class="flex flex-col gap-2">
          <div :class="frame">
            <ResponsiveBox :order="o" class="cela-glass rounded-lg">${CONTENT}</ResponsiveBox>
          </div>
          <span class="typo-mono-micro text-subtle">order="{{ o }}"</span>
        </div>
      </div>
    </div>`,
  }),
};

export const Anchors: Story = {
  render: () => ({
    components: { Button, ResponsiveBox },
    setup: () => ({ anchors: ANCHORS, big: ref(false), frame: FRAME }),
    template: `<div class="flex flex-col items-start gap-4">
      <Button size="xs" variant="secondary" @click="big = !big">Toggle content</Button>
      <div class="grid grid-cols-2 gap-6">
        <div v-for="a in anchors" :key="a.anchorX + a.anchorY" class="flex flex-col gap-2">
          <div :class="frame">
            <ResponsiveBox :anchor-x="a.anchorX" :anchor-y="a.anchorY" class="cela-glass rounded-lg">
              ${CONTENT}
            </ResponsiveBox>
          </div>
          <span class="typo-mono-micro text-subtle">{{ a.anchorX }} / {{ a.anchorY }}</span>
        </div>
      </div>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { Button, ResponsiveBox },
    setup: () => ({ index: ref(0), labels: ["Open", "Open thread", "Open the pricing thread"] }),
    template: `<div class="flex min-h-72 flex-col items-center justify-center gap-5">
      <p class="typo-body text-muted max-w-md text-center">
        The engine behind the cursor label and every island expand, so the pill follows its content instead of jumping.
      </p>
      <div class="border-border bg-raised rounded-lg border px-2 py-1">
        <ResponsiveBox>
          <span class="typo-mono-micro text-subtle block whitespace-nowrap uppercase">{{ labels[index] }}</span>
        </ResponsiveBox>
      </div>
      <Button size="xs" variant="ghost" @click="index = (index + 1) % labels.length">Next label</Button>
    </div>`,
  }),
};
