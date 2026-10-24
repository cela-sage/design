import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Send } from "@lucide/vue";

import Button from "./button.vue";
import Kbd from "./kbd.vue";

const TONES = ["default", "inverse"] as const;
const NAMED_KEYS = ["cmd", "shift", "opt", "ctrl", "enter", "escape", "tab", "up", "down", "left", "right", "backspace", "delete"];

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: { tone: { control: "inline-radio", options: TONES } },
  args: { keys: "cmd shift Z", label: "redo", tone: "default" },
  component: Kbd,
  title: "UI/Kbd",
} satisfies Meta<typeof Kbd>;

export default meta;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => ({
    components: { Kbd },
    template: `<div class="flex items-center gap-4">
      <div class="bg-raised border-border rounded-xl border px-4 py-3">
        <Kbd keys="cmd K" label="search" />
      </div>
      <div class="bg-secondary rounded-xl px-4 py-3">
        <Kbd keys="cmd K" label="search" tone="inverse" />
      </div>
      <div class="bg-primary rounded-xl px-4 py-3">
        <Kbd keys="cmd enter" tone="inverse" />
      </div>
    </div>`,
  }),
};

export const InContext: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Button, Kbd },
    setup: () => ({ keys: NAMED_KEYS, Send }),
    template: `<div class="flex flex-col gap-6">
      <div class="border-border bg-raised grid w-80 grid-cols-2 gap-x-6 gap-y-2 rounded-xl border p-4">
        <template v-for="k in keys" :key="k">
          <span class="typo-mono-micro text-muted">{{ k }}</span>
          <Kbd :keys="k" />
        </template>
      </div>
      <div class="flex items-center gap-3">
        <Button :icon="Send" data-tip="Send the draft · {cmd enter}">Send</Button>
        <Button data-tip="Back · {esc}" variant="outline">Back</Button>
        <span class="typo-caption text-muted">Hover for the tip, which draws its keys as inverse caps.</span>
      </div>
    </div>`,
  }),
};
