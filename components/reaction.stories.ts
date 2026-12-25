import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Reaction from "./reaction.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { emoji: "👍", names: "Nova" },
  component: Reaction,
  title: "Sidecar/Reaction",
} satisfies Meta<typeof Reaction>;

export default meta;

export const Playground: Story = {};

export const EveryKind: Story = {
  render: () => ({
    components: { Reaction },
    template: `<div class="ink-stage"><Reaction emoji="👀" names="Nova" /><Reaction :count="3" emoji="👍" names="Nova, Iris and you" own /><Reaction code="shipit" emoji="🚢" gone names="Iris" /><Reaction emoji="✅" locked names="Nova" /></div>`,
  }),
};
