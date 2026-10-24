import type { ComponentPropsAndSlots, Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import Button from "./button.vue";
import FieldMessage from "./field-message.vue";
import TextInput from "./text-input.vue";

const TONES = ["error", "success"] as const;

type FieldMessageArgs = ComponentPropsAndSlots<typeof FieldMessage> & { message: string };
type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: { tone: { control: "inline-radio", options: TONES } },
  args: { message: "That address is already connected.", tone: "error" },
  component: FieldMessage,
  render: (args) => ({
    components: { FieldMessage },
    setup: () => ({ args }),
    template: `<FieldMessage :tone="args.tone">{{ args.message }}</FieldMessage>`,
  }),
  title: "UI/FieldMessage",
} satisfies Meta<FieldMessageArgs>;

export default meta;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => ({
    components: { FieldMessage },
    template: `<div class="flex flex-col gap-3">
      <FieldMessage tone="error">That address is already connected.</FieldMessage>
      <FieldMessage tone="success">Connected, Cela will read from it tonight.</FieldMessage>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { Button, FieldMessage, TextInput },
    setup: () => {
      const email = ref("anna@");
      const attempt = ref(0);
      const valid = ref<boolean>();
      const check = (): void => {
        attempt.value += 1;
        valid.value = Object.assign(document.createElement("input"), { type: "email", value: email.value }).checkValidity();
      };
      return { attempt, check, email, valid };
    },
    template: `<form class="flex w-80 flex-col gap-2" @submit.prevent="check">
      <span class="typo-meta-strong text-muted">Work email</span>
      <TextInput v-model="email" :invalid="valid === false" placeholder="you@company.com" />
      <FieldMessage v-if="valid === false" :key="attempt">Enter a full address, like anna@cela.dev.</FieldMessage>
      <FieldMessage v-else-if="valid" tone="success">Looks right.</FieldMessage>
      <div class="pt-2">
        <Button type="submit">Check</Button>
      </div>
    </form>`,
  }),
};
