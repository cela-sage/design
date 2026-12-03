import type { Meta, StoryObj } from "@storybook/vue3-vite";

import DiffBlock from "./diff-block.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: {
    file: "server/api/login.ts",
    lines: [
      { n: 22, text: "const user = await find(email);" },
      { n: 23, type: "del", text: "return verify(user, password);" },
      { n: 23, type: "add", text: "if (await locked(user)) return tooManyTries();" },
      { n: 24, type: "add", text: "return verify(user, password);" },
    ],
  },
  component: DiffBlock,
  render: (args) => ({
    components: { DiffBlock },
    setup: () => ({ args }),
    template: `<div style="width: 560px"><DiffBlock v-bind="args" /></div>`,
  }),
  title: "Sidecar/DiffBlock",
} satisfies Meta<typeof DiffBlock>;

export default meta;

export const Playground: Story = {};
