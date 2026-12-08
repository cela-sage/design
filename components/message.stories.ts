import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Message from "./message.vue";

type Story = StoryObj<typeof meta>;

const LONG = Array.from(
  { length: 9 },
  (_, line) => `<p>Line ${line + 1}: the sign-in limit holds, and the sixth try locks the account for 15 minutes.</p>`,
).join("");

const meta = {
  args: { name: "Nova", state: "idle", time: "09:27" },
  component: Message,
  render: (args) => ({
    components: { Message },
    setup: () => ({ args }),
    template: `<div style="width: 560px"><Message v-bind="args">I limited sign-in to five tries. The sixth locks the account for 15 minutes.</Message></div>`,
  }),
  title: "Sidecar/Message",
} satisfies Meta<typeof Message>;

export default meta;

export const Playground: Story = {};

export const AConversation: Story = {
  render: () => ({
    components: { Message },
    template: `<div style="width: 560px; display: flex; flex-direction: column; gap: 16px"><Message from="person" name="the user D" time="09:20">Can a locked account still reset its password?</Message><Message name="Nova" time="09:27">Yes. The lock only covers sign-in, so the reset link keeps working.</Message><Message from="event">Nova went back to work</Message></div>`,
  }),
};

export const AFace: Story = {
  render: () => ({
    components: { Message },
    template: `<div style="width: 560px"><Message name="Nova" time="09:27"><template #face><span style="width: 32px; height: 32px; border-radius: 50%; background: var(--surface-raised); display: grid; place-items: center">N</span></template>The face is whatever the slot holds, and the default is Ink's own avatar.</Message></div>`,
  }),
};

export const FollowOn: Story = {
  render: () => ({
    components: { Message },
    template: `<div style="width: 560px"><Message name="Nova" time="09:27">Yes. The lock only covers sign-in.</Message><Message follow time="09:29">The reset link keeps working, and it expires after an hour.</Message><Message follow time="09:31">Hover a follow-on to read its time in the gutter.</Message></div>`,
  }),
};

export const LongFolded: Story = {
  render: () => ({
    components: { Message },
    template: `<div style="width: 560px"><Message clamp name="Nova" time="09:27"><div>${LONG}</div></Message></div>`,
  }),
};

export const LongOpen: Story = {
  render: () => ({
    components: { Message },
    template: `<div style="width: 560px"><Message clamp open name="Nova" time="09:27"><div>${LONG}</div></Message></div>`,
  }),
};

export const AFoot: Story = {
  render: () => ({
    components: { Message },
    template: `<div style="width: 560px"><Message clamp name="Nova" time="09:27"><div>${LONG}</div><template #foot><span class="ink-text-caption">Reactions and replies sit here, and stay in view while the body is folded.</span></template></Message></div>`,
  }),
};

export const ShortWithClamp: Story = {
  render: () => ({
    components: { Message },
    template: `<div style="width: 560px"><Message clamp name="Nova" time="09:27">A body of one line has no Show more.</Message></div>`,
  }),
};
