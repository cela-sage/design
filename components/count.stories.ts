import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Count from "./count.vue";
import Scene from "./scene.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { at: 0.2, for: 1.6, to: 1284 },
  component: Count,
  render: (args) => ({
    components: { Count, Scene },
    setup: () => ({ args }),
    template: `<Scene clock="loop" :length="3" class="ink-label"><Count v-bind="args" style="color: var(--ink)" /> lines read today</Scene>`,
  }),
  title: "Motion/Count",
} satisfies Meta<typeof Count>;

export default meta;

export const Playground: Story = {};
