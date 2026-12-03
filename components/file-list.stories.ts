import type { Meta, StoryObj } from "@storybook/vue3-vite";

import FileList from "./file-list.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    current: "server/api/login.ts",
    files: [
      { path: "server/api/login.ts", additions: 24, deletions: 3, reviewed: true },
      { path: "server/utils/rate-limit.ts", status: "added", additions: 41 },
      { path: "server/utils/attempts.ts", status: "deleted", deletions: 18 },
    ],
  },
  component: FileList,
  render: (args) => ({
    components: { FileList },
    setup: () => ({ args }),
    template: `<div style="width: 440px"><FileList v-bind="args" /></div>`,
  }),
  title: "Sidecar/FileList",
} satisfies Meta<typeof FileList>;

export default meta;

export const Playground: Story = {};
