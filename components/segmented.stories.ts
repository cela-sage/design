import type { Meta, StoryObj } from "@storybook/vue3-vite";
import type { ConcreteComponent } from "vue";

import { Inbox, Layers, Sparkles, Users } from "@lucide/vue";
import { ref } from "vue";

import GenericSegmented from "./segmented.vue";

// A generic <script setup> compiles to a generic function, which Storybook's Component type rejects.
const Segmented = GenericSegmented as unknown as ConcreteComponent;

const VARIANTS = ["track", "bare"] as const;
const OPTIONS = [
  { label: "All", value: "all" },
  { count: 3, label: "Needs you", value: "needs-you" },
  { label: "Watching", value: "watching" },
];
const VIEWS = [
  { hint: "Every thread", icon: Inbox, label: "All threads", value: "all" },
  { hint: "Waiting on you", icon: Sparkles, label: "Needs you", value: "needs-you" },
  { hint: "Shared with people", icon: Users, label: "With people", value: "people" },
];

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: { variant: { control: "inline-radio", options: VARIANTS } },
  args: { fill: false, options: OPTIONS, variant: "track" },
  component: Segmented,
  render: (args) => ({
    components: { Segmented },
    setup: () => ({ args, model: ref("all") }),
    template: `<div class="w-96"><Segmented v-model="model" v-bind="args" /></div>`,
  }),
  title: "UI/Segmented",
} satisfies Meta<typeof Segmented>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => ({
    components: { Segmented },
    setup: () => ({ model: ref("all"), options: OPTIONS, variants: VARIANTS }),
    template: `<div class="flex flex-col items-start gap-4">
      <div v-for="v in variants" :key="v" class="flex items-center gap-3">
        <span class="typo-mono-micro text-muted w-12">{{ v }}</span>
        <Segmented v-model="model" :options="options" :variant="v" />
      </div>
    </div>`,
  }),
};

export const States: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Segmented },
    setup: () => ({ model: ref("all"), views: VIEWS }),
    template: `<div class="flex flex-col gap-6">
      <div class="flex flex-col gap-2">
        <span class="typo-mono-micro text-muted">fill, wide row</span>
        <div class="w-[28rem]"><Segmented v-model="model" :options="views" fill /></div>
      </div>
      <div class="flex flex-col gap-2">
        <span class="typo-mono-micro text-muted">fill, under 280px: icons, the label stays for screen readers and the hint is the tip</span>
        <div class="w-56"><Segmented v-model="model" :options="views" fill /></div>
      </div>
    </div>`,
  }),
};

export const InContext: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Segmented },
    setup: () => ({
      mode: ref("autopilot"),
      modes: [
        { hint: "Cela drives", icon: Sparkles, label: "Autopilot", value: "autopilot" },
        { hint: "You drive", icon: Layers, label: "Copilot", value: "copilot" },
      ],
      view: ref("all"),
      views: OPTIONS,
    }),
    template: `<div class="flex flex-col items-start gap-4">
      <Segmented v-model="view" :options="views" />
      <Segmented v-model="mode" :options="modes" />
      <span class="typo-mono-micro text-muted">{{ view }} · {{ mode }}</span>
    </div>`,
  }),
};
