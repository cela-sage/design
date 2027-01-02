import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Badge from "./badge.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {},
  component: Badge,
  render: (args) => ({
    components: { Badge },
    setup: () => ({ args }),
    template: `<Badge>Bug</Badge>`,
  }),
  title: "Status/Badge",
} satisfies Meta<typeof Badge>;

export default meta;

export const Playground: Story = {};

export const Words: Story = {
  render: () => ({
    components: { Badge },
    template: `<div class="ink-stage"><Badge>Bug</Badge><Badge>Draft</Badge><Badge>Push</Badge><Badge>Refined</Badge></div>`,
  }),
};

export const NeedsYou: Story = {
  render: () => ({
    components: { Badge },
    template: `<div class="ink-stage"><Badge needs>2</Badge><Badge needs>14</Badge></div>`,
  }),
};

export const NamesALine: Story = {
  render: () => ({
    components: { Badge },
    template: `<div class="ink-stage"><Badge hue="var(--agent-mint)">share-climb</Badge><Badge hue="var(--agent-orchid)">elevation-profile</Badge><Badge hue="var(--agent-sky)">upload-retries</Badge><Badge>main</Badge></div>`,
  }),
};
