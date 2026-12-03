import type { Meta, StoryObj } from "@storybook/vue3-vite";

import StatusLine from "./status-line.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { agent: { name: "Nova", state: "working" }, time: "now" },
  component: StatusLine,
  render: (args) => ({
    components: { StatusLine },
    setup: () => ({ args }),
    template: `<div style="width: 520px"><StatusLine v-bind="args">Nova is planning rate limiting</StatusLine></div>`,
  }),
  title: "The curtain/StatusLine",
} satisfies Meta<typeof StatusLine>;

export default meta;

export const Playground: Story = {};

export const WhileWorkRuns: Story = {
  render: () => ({
    components: { StatusLine },
    template: `<div style="width: 520px; display: flex; flex-direction: column; gap: 12px"><StatusLine :agent="{ name: 'Nova', state: 'working' }" time="now">Nova is planning rate limiting</StatusLine><StatusLine :agent="{ name: 'Auth', rank: 'lead', state: 'thinking' }" time="now">Auth is reading the session code</StatusLine><StatusLine :agent="{ name: 'Pike' }" quiet time="09:41">Pike went offline</StatusLine></div>`,
  }),
};
