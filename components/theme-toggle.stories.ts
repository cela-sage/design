import type { Meta, StoryObj } from "@storybook/vue3-vite";

import ThemeToggle from "./theme-toggle.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  component: ThemeToggle,
  render: () => ({
    components: { ThemeToggle },
    template: `<div class="flex flex-col items-center gap-2">
      <ThemeToggle />
      <p class="typo-caption text-muted">The toggle pins itself to the top right and writes data-theme on &lt;html&gt;.</p>
    </div>`,
  }),
  title: "UI/ThemeToggle",
} satisfies Meta<typeof ThemeToggle>;

export default meta;

export const Playground: Story = {};
