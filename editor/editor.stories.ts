import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import CodeEditor from "./code-editor.vue";
import DiffEditor from "./diff-editor.vue";

const RULE = `# Product

Owns the conversation, the board, artifacts and navigation.

- Every screen is built on Ink, never a look of its own.
- A change people see ships with its CHANGELOG line.
- Ask Engineering before touching the server.`;

const ASKED = RULE.replace(
  "- Ask Engineering before touching the server.",
  "- Engineering owns the server; Product asks its lead first.",
);

const COMPONENT = `<script setup lang="ts">
import type { Trail } from "~/types/trail";

const { trail, isOpen = false } = defineProps<{ trail: Trail; isOpen?: boolean }>();
const km = computed((): string => \`\${Math.round(trail.metres / 1000)} km\`);
</script>

<template>
  <button type="button" :data-open="isOpen" @click="$emit('open', trail.id)">
    <Icon name="route" /> {{ trail.name }} <small v-if="isOpen">{{ km }}</small>
  </button>
</template>

<style scoped>
button {
  @apply rounded-md bg-surface;

  &:hover {
    color: var(--ink);
  }
}
</style>`;

const meta = {
  component: CodeEditor,
  title: "Editor/Monaco",
} satisfies Meta<typeof CodeEditor>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Code: Story = {
  args: { label: "Product rule", modelValue: RULE, path: "product.md" },
  render: (args) => ({
    components: { CodeEditor },
    setup: () => ({ args, text: ref(args.modelValue) }),
    template: `<div style="width: 640px; border: 1px solid var(--line); border-radius: var(--radius-lg); overflow: hidden"><CodeEditor v-bind="args" v-model="text" /></div>`,
  }),
};

export const Vue: Story = {
  args: { label: "A trail", modelValue: COMPONENT, path: "trail.vue" },
  render: Code.render,
};

export const DiffInline: Story = {
  args: { label: "Product rule", modelValue: ASKED, path: "product.md" },
  render: (args) => ({
    components: { DiffEditor },
    setup: () => ({ args, original: ref(RULE), text: ref(ASKED) }),
    template: `<div style="width: 640px; border: 1px solid var(--line); border-radius: var(--radius-lg); overflow: hidden"><DiffEditor :label="args.label" :path="args.path" :original="original" v-model="text" inline /></div>`,
  }),
};

export const DiffTwoPanes: Story = {
  args: { label: "Product rule", modelValue: ASKED, path: "product.md" },
  render: (args) => ({
    components: { DiffEditor },
    setup: () => ({ args, original: ref(RULE), text: ref(ASKED) }),
    template: `<div style="width: 960px; border: 1px solid var(--line); border-radius: var(--radius-lg); overflow: hidden"><DiffEditor :label="args.label" :path="args.path" :original="original" v-model="text" /></div>`,
  }),
};
