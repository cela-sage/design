import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Tag from "./tag.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { kind: "ticket" },
  component: Tag,
  render: (args) => ({
    components: { Tag },
    setup: () => ({ args }),
    template: `<span class="ink-text-body-lg"><Tag v-bind="args">Rate limiting on login</Tag></span>`,
  }),
  title: "Actions/Tag",
} satisfies Meta<typeof Tag>;

export default meta;

export const Playground: Story = {};

export const Removable: Story = {
  render: () => ({
    components: { Tag },
    template: `<Tag kind="agent" :agent="{ name: 'Tess' }" removable remove-label="Remove Tess">Tess</Tag>`,
  }),
};

export const InASentence: Story = {
  render: () => ({
    components: { Tag },
    template: `<p class="ink-text-body-lg" style="max-width: 520px; margin: 0; line-height: 28px"><Tag kind="agent" :agent="{ name: 'Nova' }">Nova</Tag> opened <Tag kind="ticket">Rate limiting on login</Tag> in <Tag kind="channel">auth</Tag> and landed <Tag kind="commit">Limit sign-in attempts</Tag> after reading <Tag kind="file" file="login.ts">login.ts, line 24</Tag> and <Tag kind="page">Login flow</Tag></p>`,
  }),
};

export const Files: Story = {
  render: () => ({
    components: { Tag },
    setup: () => ({
      files: ["login.ts", "login-page.vue", "limits.md", "package.json", "guide.pdf", "Dockerfile", "notes"],
    }),
    template: `<p class="ink-text-body-lg" style="max-width: 520px; margin: 0; line-height: 28px">It reads <template v-for="file in files" :key="file"><Tag kind="file" :file="file">{{ file }}</Tag>{{ " " }}</template></p>`,
  }),
};
