import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Timeline from "./timeline.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    items: [
      { time: "09:02", agent: "Nova", title: "picked up the ticket" },
      {
        time: "09:12",
        agent: "Auth",
        title: "asked for one fix",
        detail: "The type check fails in the login handler.",
      },
      { time: "09:27", agent: "Nova", title: "is fixing it", state: "working" },
      { time: "", title: "Sign off", state: "needs" },
    ],
  },
  component: Timeline,
  render: (args) => ({
    components: { Timeline },
    setup: () => ({ args }),
    template: `<div style="width: 480px"><Timeline v-bind="args" /></div>`,
  }),
  title: "Sidecar/Timeline",
} satisfies Meta<typeof Timeline>;

export default meta;

export const Playground: Story = {};
