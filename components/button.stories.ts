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
    template: `<div class="ink-stage"><Button size="sm">Small</Button><Button size="md">Medium</Button><Button size="lg">Large</Button></div>`,
  }),
};
