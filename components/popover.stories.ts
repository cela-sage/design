import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Button from "./button.vue";
import Popover from "./popover.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { label: "Hand over", open: true, side: "bottom" },
  component: Popover,
  render: (args) => ({
    components: { Button, Popover },
    setup: () => ({ args }),
    template: `
      <div style="height: 220px">
        <Popover v-bind="args">
          <template #trigger><Button>Hand over</Button></template>
          <div style="padding: var(--space-1) var(--space-4) var(--space-4); width: 260px; box-sizing: border-box">Nova takes the ticket and asks before it pushes.</div>
        </Popover>
      </div>`,
  }),
  title: "Overlays/Popover",
} satisfies Meta<typeof Popover>;

export default meta;

export const Playground: Story = {};

export const HoverCard: Story = { args: { hover: true, label: "Nova", open: false } };
