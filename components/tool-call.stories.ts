import type { Meta, StoryObj } from "@storybook/vue3-vite";

import ToolCall from "./tool-call.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { kind: "run", target: "pnpm check", status: "ok", duration: "42s", open: true },
  component: ToolCall,
  render: (args) => ({
    components: { ToolCall },
    setup: () => ({ args }),
    template: `<div style="width: 560px"><ToolCall v-bind="args">Lint, structure, types and unused code all pass.</ToolCall></div>`,
  }),
  title: "Sidecar/ToolCall",
} satisfies Meta<typeof ToolCall>;

export default meta;

export const Playground: Story = {};

export const Kinds: Story = {
  render: () => ({
    components: { ToolCall },
    template: `<div style="width: 560px; display: flex; flex-direction: column; gap: 6px"><ToolCall kind="read" target="login.ts" duration="1s" /><ToolCall kind="edit" target="rate-limit.ts" duration="4s" /><ToolCall kind="search" target="lockout" status="running" /><ToolCall kind="run" target="pnpm typecheck" status="error" duration="18s" /></div>`,
  }),
};
