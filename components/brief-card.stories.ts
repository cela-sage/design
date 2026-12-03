import type { Meta, StoryObj } from "@storybook/vue3-vite";

import BriefCard from "./brief-card.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    kicker: "Thursday 3 December",
    title: "Good morning",
    footer: "Prepared at 07:30",
    sections: [
      {
        label: "Needs you",
        needs: true,
        items: [{ text: "Merge rate limiting on login" }, { text: "Answer Auth about the lockout email" }],
      },
      {
        label: "Today",
        items: [
          { time: "09:30", text: "Stand-up" },
          { time: "15:00", text: "Demo with the team" },
        ],
      },
    ],
  },
  component: BriefCard,
  render: (args) => ({
    components: { BriefCard },
    setup: () => ({ args }),
    template: `<div style="width: 420px"><BriefCard v-bind="args" /></div>`,
  }),
  title: "Assistant/BriefCard",
} satisfies Meta<typeof BriefCard>;

export default meta;

export const Playground: Story = {};

export const Print: Story = {
  render: () => ({
    components: { BriefCard },
    template: `<BriefCard variant="print" kicker="Thursday 3 December" title="Good morning" :sections="[{ label: 'Needs you', needs: true, items: [{ text: 'Merge rate limiting on login' }] }, { label: 'Today', items: [{ time: '09:30', text: 'Stand-up' }] }]" />`,
  }),
};
