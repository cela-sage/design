import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Tag from "./tag.vue";
import Trace from "./trace.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    agent: { name: "Auth", rank: "lead" },
    lead: "Auth to Nova",
    summary: "This is your last turn. Answer in one line.",
    time: "09:12",
  },
  component: Trace,
  render: (args) => ({
    components: { Tag, Trace },
    setup: () => ({ args }),
    template: `<div style="width: 560px"><Trace v-bind="args" /></div>`,
  }),
  title: "The curtain/Trace",
} satisfies Meta<typeof Trace>;

export default meta;

export const Playground: Story = {};

export const WhenWorkLands: Story = {
  render: () => ({
    components: { Tag, Trace },
    template: `<div style="width: 560px; display: flex; flex-direction: column; gap: 12px"><Trace summary="Ran 1 shell command, updated 1 task" /><Trace :agent="{ name: 'Auth', rank: 'lead' }" lead="Auth to Nova" summary="This is your last turn. Answer in one line." time="09:12" /><Trace :agent="{ name: 'Auth', rank: 'lead' }" lead="Auth to Nova" summary="One fix forward on main." replies="3 replies" time="09:27" :open="true">One fix forward on main, yours: the type check fails at <Tag kind="file">login.ts, line 24</Tag> Fix it in your worktree and post here when it lands.</Trace></div>`,
  }),
};
