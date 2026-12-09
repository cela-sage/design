import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Button from "./button.vue";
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
    template: `<div style="width: 560px; display: flex; flex-direction: column; gap: 6px"><ToolCall kind="read" target="login.ts" duration="1s" /><ToolCall kind="edit" target="rate-limit.ts" duration="4s" /><ToolCall kind="search" target="lockout" status="running" /><ToolCall kind="run" target="pnpm typecheck" status="error" duration="18s" /><ToolCall kind="tool" label="Skill" target="create-artifact" /></div>`,
  }),
};

export const Statuses: Story = {
  render: () => ({
    components: { ToolCall },
    template: `<div style="width: 560px; display: flex; flex-direction: column; gap: 6px"><ToolCall target="pnpm build" status="running" /><ToolCall target="pnpm build" duration="38s" /><ToolCall target="pnpm build" status="error" duration="12s" /><ToolCall target="pnpm build" status="stopped" /></div>`,
  }),
};

export const Counts: Story = {
  render: () => ({
    components: { ToolCall },
    template: `<div class="ink-tools" style="width: 560px"><ToolCall kind="edit" label="Edited" target="rate-limit.ts" :additions="12" :deletions="3" duration="4s" /><ToolCall kind="edit" label="Wrote" target="lockout.ts" :additions="48" duration="2s" /></div>`,
  }),
};

export const Actions: Story = {
  render: () => ({
    components: { Button, ToolCall },
    template: `<div class="ink-tools" style="width: 560px"><ToolCall kind="edit" label="Edited" target="rate-limit.ts" :additions="12" :deletions="3" duration="4s"><template #actions><Button size="sm">Review</Button></template>@@ -12,3 +12,12 @@</ToolCall></div>`,
  }),
};

export const LongOutput: Story = {
  args: { open: true },
  render: (args) => ({
    components: { ToolCall },
    setup: () => ({ args, lines: Array.from({ length: 60 }, (_, at) => `line ${at + 1} of the build log`).join("\n") }),
    template: `<div style="width: 560px"><ToolCall v-bind="args" kind="run" label="Ran" target="pnpm build" duration="38s">{{ lines }}</ToolCall></div>`,
  }),
};
