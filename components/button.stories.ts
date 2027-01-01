import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Button from "./button.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { variant: "primary", size: "md", kbd: "↵" },
  component: Button,
  render: (args) => ({
    components: { Button },
    setup: () => ({ args }),
    template: `<Button v-bind="args">Merge it</Button>`,
  }),
  title: "Actions/Button",
} satisfies Meta<typeof Button>;

export default meta;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => ({
    components: { Button },
    template: `<div class="ink-stage"><Button variant="primary" kbd="↵">Merge it</Button><Button variant="secondary" kbd="E">Edit</Button><Button variant="ghost">Look first</Button><Button variant="danger">Delete agent</Button><Button variant="primary" disabled>Send</Button></div>`,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { Button },
    template: `<div class="ink-stage"><Button size="xs">Extra small</Button><Button size="sm">Small</Button><Button size="md">Medium</Button><Button size="lg">Large</Button></div>`,
  }),
};

export const OnALine: Story = {
  render: () => ({
    components: { Button },
    setup: () => ({ variants: ["ghost", "secondary"] }),
    template: `<div style="display: grid; gap: var(--space-4); width: 480px">
      <div v-for="variant of variants" :key="variant" style="display: flex; justify-content: space-between; padding-left: var(--space-2); border-radius: var(--radius-lg); background: var(--surface-raised); --ink-fill: var(--line)">
        <span class="ink-text-meta">mkdir -p maps</span>
        <Button size="xs" :variant="variant">Ask Theo</Button>
      </div>
    </div>`,
  }),
};

export const States: Story = {
  render: () => ({
    components: { Button },
    template: `<div class="ink-stage"><Button variant="ghost">Closed menu</Button><Button aria-expanded="true" aria-haspopup="menu" variant="ghost">Open menu</Button><Button disabled>Disabled</Button><Button aria-disabled="true">Can't yet, its tooltip says why</Button><Button aria-disabled="true" variant="primary">Merge it</Button></div>`,
  }),
};
