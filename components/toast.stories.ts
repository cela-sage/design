import type { ComponentPropsAndSlots, Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import Button from "./button.vue";
import Toast from "./toast.vue";

const VARIANTS = ["neutral", "success", "warning", "destructive"] as const;

type ToastArgs = ComponentPropsAndSlots<typeof Toast> & { message: string };
type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: { variant: { control: "inline-radio", options: VARIANTS } },
  args: { message: "Asked Claude to send explainer.md", variant: "neutral" },
  component: Toast,
  render: (args) => ({
    components: { Toast },
    setup: () => ({ args }),
    template: `<Toast :key="args.variant" :variant="args.variant">{{ args.message }}</Toast>`,
  }),
  title: "UI/Toast",
} satisfies Meta<ToastArgs>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Toast },
    template: `<div class="flex flex-col items-start gap-3">
      <Toast variant="neutral">Asked Claude to send explainer.md</Toast>
      <Toast variant="success">Slack connected successfully</Toast>
      <Toast variant="warning">Syncing 247 messages…</Toast>
      <Toast variant="destructive">GitHub token expired</Toast>
    </div>`,
  }),
};

export const InContext: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { Button, Toast },
    setup: () => {
      const toasts = ref<{ id: number; text: string; variant: (typeof VARIANTS)[number] }[]>([]);
      let next = 0;
      const push = (variant: (typeof VARIANTS)[number], text: string): void => {
        const id = next++;
        toasts.value = [...toasts.value, { id, text, variant }];
        setTimeout(() => (toasts.value = toasts.value.filter((t) => t.id !== id)), 3200);
      };
      return { push, toasts };
    },
    template: `<div class="border-border bg-canvas relative flex h-80 w-[32rem] flex-col items-start gap-2 overflow-hidden rounded-2xl border p-4">
      <Button @click="push('neutral', 'Asked Claude to send explainer.md')">Send</Button>
      <Button variant="outline" @click="push('success', 'Slack connected successfully')">Connect Slack</Button>
      <Button variant="ghost" @click="push('destructive', 'GitHub token expired')">Fail a sync</Button>
      <div class="absolute inset-x-0 bottom-4 flex flex-col items-center gap-2">
        <Toast v-for="t in toasts" :key="t.id" :variant="t.variant">{{ t.text }}</Toast>
      </div>
    </div>`,
  }),
};
