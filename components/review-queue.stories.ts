import type { Meta, StoryObj } from "@storybook/vue3-vite";

import ReviewCard from "./review-card.vue";
import ReviewQueue from "./review-queue.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { count: 2, subtitle: "The first one is open. Answering it opens the next." },
  component: ReviewQueue,
  render: (args) => ({
    components: { ReviewCard, ReviewQueue },
    setup: () => ({ args }),
    template: `<div style="width: 720px"><ReviewQueue v-bind="args"><ReviewCard :agent="{ name: 'Nova' }" kind="Pull request" time="2 min ago" title="Merge rate limiting on login?" why="Every check passes." risk="low" approve-label="Merge it" /><ReviewCard :agent="{ name: 'Wren' }" kind="Email" title="Send the weekly summary to the team?" status="approved" /></ReviewQueue></div>`,
  }),
  title: "Assistant/ReviewQueue",
} satisfies Meta<typeof ReviewQueue>;

export default meta;

export const Playground: Story = {};

export const NothingNeedsYou: Story = {
  render: () => ({
    components: { ReviewCard, ReviewQueue },
    template: `<div style="width: 720px"><ReviewQueue :count="0" /></div>`,
  }),
};
