import type { Meta, StoryObj } from "@storybook/vue3-vite";

import DiffBlock from "./diff-block.vue";
import ReviewCard from "./review-card.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    agent: { name: "Nova" },
    kind: "Pull request",
    time: "2 min ago",
    title: "Merge rate limiting on login?",
    why: "Five failed sign-ins lock an account for 15 minutes.",
    source: { label: "The ticket" },
    risk: "low",
    approveLabel: "Merge it",
  },
  component: ReviewCard,
  render: (args) => ({
    components: { DiffBlock, ReviewCard },
    setup: () => ({ args }),
    template: `<div style="width: 720px"><ReviewCard v-bind="args"><DiffBlock file="server/api/login.ts" :lines="[{ n: 23, type: 'add', text: 'if (await locked(user)) return tooManyTries();' }]" /></ReviewCard></div>`,
  }),
  title: "Assistant/ReviewCard",
} satisfies Meta<typeof ReviewCard>;

export default meta;

export const Playground: Story = {};
