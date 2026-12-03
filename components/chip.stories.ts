import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Chip from "./chip.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { label: "Team", value: "All", caret: true },
  component: Chip,
  title: "Actions/Chip",
} satisfies Meta<typeof Chip>;

export default meta;

export const Playground: Story = {};

export const Kinds: Story = {
  render: () => ({
    components: { Chip },
    template: `<div class="ink-stage"><Chip dot value="sidecar" caret /><Chip label="Team" value="All" caret /><Chip :pressed="false">Needs you 4</Chip><Chip :pressed="true">Needs you 4</Chip><Chip icon="play" value="pnpm check" mono caret /></div>`,
  }),
};
