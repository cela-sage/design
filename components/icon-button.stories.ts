import type { Meta, StoryObj } from "@storybook/vue3-vite";

import IconButton from "./icon-button.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { icon: "search", label: "Search" },
  component: IconButton,
  title: "Actions/IconButton",
} satisfies Meta<typeof IconButton>;

export default meta;

export const Playground: Story = {};

export const InARow: Story = {
  render: () => ({
    components: { IconButton },
    template: `<div class="ink-stage"><IconButton icon="org" label="Org" current /><IconButton icon="board" label="Board" /><IconButton icon="terminal" label="Terminal" /><IconButton icon="layers" label="Artifacts" :pressed="true" /><IconButton icon="more" label="More" size="sm" /></div>`,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { IconButton },
    template: `<div class="ink-stage"><IconButton icon="undo" label="Undo" size="xs" /><IconButton icon="undo" label="Undo" size="sm" /><IconButton icon="undo" label="Undo" /></div>`,
  }),
};

export const StartAndStop: Story = {
  render: () => ({
    components: { IconButton },
    template: `<div class="ink-stage"><IconButton does="start" icon="play" label="Run" size="sm" /><IconButton does="start" icon="play" label="Run" /><IconButton does="stop" icon="stop" label="Stop" size="sm" /><IconButton does="stop" icon="stop" label="Stop" /><IconButton does="start" disabled icon="play" label="Run" /><IconButton does="stop" disabled icon="stop" label="Stop" /></div>`,
  }),
};
