import type { Meta, StoryObj } from "@storybook/vue3-vite";

import ChannelHeader from "./channel-header.vue";
import IconButton from "./icon-button.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    kicker: "Auth",
    title: "auth",
    meta: "Sign-in, sessions and rate limits",
    agents: [
      { name: "Lachlan", color: "cobalt", eyes: "round", rank: "lead", state: "thinking", wear: "artichoke" },
      { name: "Nova", color: "cobalt", state: "working" },
      { name: "Pike", color: "cobalt" },
    ],
  },
  component: ChannelHeader,
  render: (args) => ({
    components: { ChannelHeader, IconButton },
    setup: () => ({ args }),
    template: `<div style="width: 640px"><ChannelHeader v-bind="args"><IconButton icon="more" label="More actions for auth" /></ChannelHeader></div>`,
  }),
  title: "Sidecar/ChannelHeader",
} satisfies Meta<typeof ChannelHeader>;

export default meta;

export const Playground: Story = {};
