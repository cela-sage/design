import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Search } from "@lucide/vue";
import { ref } from "vue";

import FieldMessage from "./field-message.vue";
import Icon from "./icon.vue";
import TextInput from "./text-input.vue";

const VARIANTS = ["field", "bare"] as const;
const TYPES = ["text", "search"] as const;

type Story = StoryObj<typeof meta>;

const meta = {
  argTypes: {
    type: { control: "inline-radio", options: TYPES },
    variant: { control: "inline-radio", options: VARIANTS },
  },
  args: {
    disabled: false,
    invalid: false,
    placeholder: "Search your work…",
    readonly: false,
    type: "text",
    variant: "field",
  },
  component: TextInput,
  render: (args) => ({
    components: { TextInput },
    setup: () => ({ args, model: ref("") }),
    template: `<div class="w-72"><TextInput v-model="model" v-bind="args" /></div>`,
  }),
  title: "UI/TextInput",
} satisfies Meta<typeof TextInput>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => ({
    components: { TextInput },
    template: `<div class="flex w-80 flex-col gap-4">
      <TextInput placeholder="variant=&quot;field&quot;" />
      <div class="border-border bg-raised rounded-xl border px-3 py-2">
        <TextInput placeholder="variant=&quot;bare&quot;, the parent is the field" variant="bare" />
      </div>
    </div>`,
  }),
};

export const Types: Story = {
  render: () => ({
    components: { Icon, TextInput },
    setup: () => ({ query: ref("pricing"), Search }),
    template: `<div class="flex w-80 flex-col gap-4">
      <TextInput placeholder="type=&quot;text&quot;" />
      <TextInput v-model="query" type="search">
        <template #leading><Icon :icon="Search" size="sm" /></template>
      </TextInput>
    </div>`,
  }),
};

export const States: Story = {
  parameters: { layout: "padded" },
  render: () => ({
    components: { TextInput },
    setup: () => ({ filled: ref("Q3 pricing"), wrong: ref("anna@") }),
    template: `<div class="flex max-w-sm flex-col gap-4">
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">Default</span>
        <TextInput placeholder="Type something…" />
      </label>
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">Filled</span>
        <TextInput v-model="filled" />
      </label>
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">Invalid</span>
        <TextInput v-model="wrong" invalid />
      </label>
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">Read only</span>
        <TextInput model-value="Synced from Gmail" readonly />
      </label>
      <label class="flex flex-col gap-1">
        <span class="typo-meta-strong text-muted">Disabled</span>
        <TextInput disabled placeholder="Can't edit this" />
      </label>
    </div>`,
  }),
};

export const InContext: Story = {
  render: () => ({
    components: { FieldMessage, Icon, TextInput },
    setup: () => ({ query: ref("launch cpy"), Search }),
    template: `<div class="border-border bg-raised flex w-96 flex-col gap-2 rounded-2xl border p-4">
      <TextInput v-model="query" :invalid="query.includes('cpy')" placeholder="Search threads" type="search">
        <template #leading><Icon :icon="Search" size="sm" /></template>
      </TextInput>
      <FieldMessage v-if="query.includes('cpy')">No threads match "cpy". Did you mean "copy"?</FieldMessage>
    </div>`,
  }),
};
