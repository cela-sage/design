import type { Meta, StoryObj } from "@storybook/vue3-vite";

import StateMark from "./state-mark.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { state: "working", color: "teal" },
  component: StateMark,
  title: "Status/StateMark",
} satisfies Meta<typeof StateMark>;

export default meta;

export const Playground: Story = {};

export const Marks: Story = {
  render: () => ({
    components: { StateMark },
    template: `<div class="ink-stage" style="gap: 20px"><div v-for="m in [{ state: 'needs' }, { state: 'error' }, { state: 'working', color: 'teal' }, { state: 'thinking', color: 'teal' }, { state: 'unread', color: 'lime' }, { state: 'blocked' }, { state: 'done' }, { state: 'done', seen: true }]" :key="m.state + (m.seen ? '-seen' : '')" style="display: flex; flex-direction: column; align-items: center; gap: 10px"><StateMark v-bind="m" /><span class="ink-label">{{ m.seen ? 'seen' : m.state }}</span></div></div>`,
  }),
};
