import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Select from "./select.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    label: "Team",
    options: ["Auth", "Billing", "Search"],
    placeholder: "Choose a team",
    hint: "The lead of this team refines the ticket.",
  },
  component: Select,
  render: (args) => ({
    components: { Select },
    setup: () => ({ args }),
    template: `<div style="width: 360px"><Select v-bind="args" /></div>`,
  }),
  title: "Input/Select",
} satisfies Meta<typeof Select>;

export default meta;

export const Playground: Story = {};

export const Small: Story = { args: { hint: undefined, label: undefined, size: "sm" } };

export const Grouped: Story = {
  args: {
    hint: undefined,
    options: [
      { label: "All teams", value: "" },
      { label: "Engineering", options: [{ label: "# cli", value: "cli" }] },
      {
        label: "Product",
        options: [
          { label: "# board", value: "board" },
          { label: "# conversation", value: "conversation" },
        ],
      },
    ],
    placeholder: undefined,
  },
};
