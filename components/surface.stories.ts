import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import { BACKDROP } from "../.storybook/backdrop";
import Button from "./button.vue";
import Surface, { PADS, SHAPES, TONES, VARIANTS } from "./surface.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    pad: { control: "inline-radio", options: PADS },
    shape: { control: "inline-radio", options: SHAPES },
    tone: { control: "inline-radio", options: TONES },
    variant: { control: "select", options: VARIANTS },
  },
  args: { interactive: false, pad: "md", tone: "neutral", variant: "card" },
  component: Surface,
  parameters: { layout: "padded" },
  render: (args) => ({
    components: { Surface },
    setup: () => ({ args }),
    template: `<div class="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl">
      ${BACKDROP}
      <Surface v-bind="args" class="w-72">
        <p class="typo-caption-strong text-fg">Surface</p>
        <p class="typo-meta text-muted mt-1">Change any control, the chrome tweens and never snaps.</p>
      </Surface>
    </div>`,
  }),
  title: "UI/Surface",
} satisfies Meta<typeof Surface>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => ({
    components: { Surface },
    setup: () => ({ variants: VARIANTS }),
    template: `<div class="relative overflow-hidden rounded-2xl p-6">
      ${BACKDROP}
      <div class="relative grid grid-cols-4 gap-4">
        <Surface v-for="v in variants" :key="v" :variant="v" pad="md">
          <span class="typo-mono-micro text-fg">{{ v }}</span>
        </Surface>
      </div>
    </div>`,
  }),
};

export const Tones: Story = {
  render: () => ({
    components: { Surface },
    setup: () => ({ tones: TONES }),
    template: `<div class="grid grid-cols-3 gap-4">
      <Surface v-for="t in tones" :key="t" :tone="t" variant="banner">{{ t }}</Surface>
    </div>`,
  }),
};

export const Shapes: Story = {
  render: () => ({
    components: { Surface },
    setup: () => ({ shapes: SHAPES }),
    template: `<div class="flex flex-wrap items-start gap-4">
      <Surface class="w-44" pad="md" variant="card">box (default)</Surface>
      <Surface v-for="s in shapes" :key="s" :shape="s" class="w-44" pad="md" variant="card">{{ s }}</Surface>
    </div>`,
  }),
};

export const Pads: Story = {
  render: () => ({
    components: { Surface },
    setup: () => ({ pads: PADS }),
    template: `<div class="flex flex-wrap items-start gap-4">
      <Surface v-for="p in pads" :key="p" :pad="p" variant="card">
        <span class="typo-mono-micro text-fg">pad {{ p }}</span>
      </Surface>
    </div>`,
  }),
};

export const States: Story = {
  render: () => ({
    components: { Surface },
    template: `<div class="flex flex-wrap items-start gap-4">
      <Surface class="w-56" interactive pad="md" variant="card">
        <p class="typo-caption-strong text-fg">interactive</p>
        <p class="typo-meta text-muted mt-1">Hover lifts the shadow, pressing scales to 0.99 and back.</p>
      </Surface>
      <Surface class="w-56" pad="md" variant="card">
        <p class="typo-caption-strong text-fg">static</p>
        <p class="typo-meta text-muted mt-1">No pointer affordance, no scale.</p>
      </Surface>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { Button, Surface },
    setup: () => ({ big: ref(false), moved: ref(false), morphed: ref(false) }),
    template: `<div class="flex flex-col gap-10">
      <section class="flex flex-col items-start gap-3">
        <p class="typo-eyebrow-sm text-muted">chrome: fill, border, radius and shadow tween together on one element</p>
        <Button size="xs" variant="secondary" @click="morphed = !morphed">Toggle chrome</Button>
        <div class="relative flex flex-wrap items-start gap-4 overflow-hidden rounded-2xl p-4">
          ${BACKDROP}
          <Surface :shape="morphed ? 'island' : undefined" :variant="morphed ? 'raised' : 'flat'" class="w-52" pad="md">
            <p class="typo-caption-strong text-fg">{{ morphed ? 'raised' : 'flat' }}</p>
          </Surface>
          <Surface :tone="morphed ? 'primary' : 'neutral'" class="w-52" pad="md" variant="banner">
            <p class="typo-caption-strong">{{ morphed ? 'primary' : 'neutral' }}</p>
          </Surface>
          <Surface :variant="morphed ? 'glass-liquid' : 'glass'" class="w-52" pad="md">
            <p class="typo-caption-strong text-fg">{{ morphed ? 'glass-liquid' : 'glass' }}</p>
          </Surface>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <p class="typo-eyebrow-sm text-muted">responsive: the box tweens to whatever the slot becomes</p>
        <div>
          <Button size="xs" variant="secondary" @click="big = !big">Toggle content</Button>
        </div>
        <div class="flex items-start justify-between gap-6">
          <Surface pad="none" responsive variant="flat">
            <div v-if="big" key="big" class="w-80 p-4">
              <p class="typo-subheading text-fg">Expanded</p>
              <p class="typo-meta text-muted mt-1">Surface keeps the chrome, ResponsiveBox owns the size.</p>
            </div>
            <div v-else key="small" class="w-44 p-4">
              <p class="typo-caption-strong text-fg">anchorX start</p>
            </div>
          </Surface>
          <Surface :responsive="{ anchorX: 'end' }" pad="none" variant="flat">
            <div v-if="big" key="big" class="w-80 p-4">
              <p class="typo-subheading text-fg">Expanded</p>
              <p class="typo-meta text-muted mt-1">Anchored right, so it grows leftward instead of drifting.</p>
            </div>
            <div v-else key="small" class="w-44 p-4">
              <p class="typo-caption-strong text-fg">anchorX end</p>
            </div>
          </Surface>
        </div>
      </section>

      <section class="flex flex-col items-start gap-3">
        <p class="typo-eyebrow-sm text-muted">movement: a caller's transform glides rather than jumping</p>
        <Button size="xs" variant="secondary" @click="moved = !moved">Toggle position</Button>
        <Surface :class="{ 'translate-x-40 rotate-3': moved }" class="w-56" pad="md" variant="raised">
          <p class="typo-caption-strong text-fg">translate and rotate</p>
          <p class="typo-meta text-muted mt-1">Compositor only, so it never reflows the page.</p>
        </Surface>
      </section>
    </div>`,
  }),
};
