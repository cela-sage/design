import type { ComponentPropsAndSlots, Meta, StoryObj } from "@storybook/vue3-vite";

import Button from "./button.vue";
import StateMessage from "./state-message.vue";

const KINDS = ["empty", "loading", "error"] as const;
const ALIGNS = ["start", "center"] as const;

type StateMessageArgs = ComponentPropsAndSlots<typeof StateMessage> & { message: string };
type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    align: { control: "inline-radio", options: ALIGNS },
    kind: { control: "inline-radio", options: KINDS },
  },
  args: { align: "start", kind: "empty", message: "Nothing needs you right now." },
  component: StateMessage,
  render: (args) => ({
    components: { StateMessage },
    setup: () => ({ args }),
    template: `<div class="h-40 w-80">
      <StateMessage :key="args.kind" :align="args.align" :kind="args.kind">{{ args.message }}</StateMessage>
    </div>`,
  }),
  title: "UI/StateMessage",
} satisfies Meta<StateMessageArgs>;

export default meta;

export const Playground: Story = {};

export const Kinds: Story = {
  render: () => ({
    components: { Button, StateMessage },
    template: `<div class="flex w-80 flex-col gap-6">
      <StateMessage kind="empty">Nothing needs you right now.</StateMessage>
      <StateMessage kind="loading">Reading your inbox…</StateMessage>
      <StateMessage kind="error">
        Gmail stopped answering.
        <template #action><Button size="xs" variant="outline">Try again</Button></template>
      </StateMessage>
    </div>`,
  }),
};

export const Aligns: Story = {
  render: () => ({
    components: { StateMessage },
    setup: () => ({ aligns: ALIGNS }),
    template: `<div class="flex gap-4">
      <div v-for="a in aligns" :key="a" class="border-border h-40 w-64 rounded-xl border border-dashed p-4">
        <StateMessage :align="a">align="{{ a }}"</StateMessage>
      </div>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { Button, StateMessage },
    template: `<div class="border-border bg-raised flex h-72 w-96 flex-col rounded-2xl border">
      <div class="border-border flex items-center justify-between border-b px-4 py-3">
        <span class="typo-subheading text-fg">Needs you</span>
      </div>
      <div class="min-h-0 flex-1 p-4">
        <StateMessage align="center">
          Nothing needs you right now. Cela will ask when a thread does.
          <template #action><Button size="xs" variant="ghost">See what Cela handled</Button></template>
        </StateMessage>
      </div>
    </div>`,
  }),
};
