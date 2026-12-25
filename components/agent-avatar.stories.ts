import type { Meta, StoryObj } from "@storybook/vue3-vite";

import AgentAvatar from "./agent-avatar.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { name: "Nova", rank: "member", state: "working", size: 56 },
  component: AgentAvatar,
  title: "Status/AgentAvatar",
} satisfies Meta<typeof AgentAvatar>;

export default meta;

export const Playground: Story = {};

export const States: Story = {
  render: () => ({
    components: { AgentAvatar },
    template: `<div class="ink-stage" style="gap: 24px"><div v-for="s in ['idle', 'working', 'thinking', 'needs', 'blocked', 'done', 'error']" :key="s" style="display: flex; flex-direction: column; align-items: center; gap: 10px"><AgentAvatar name="Nova" :size="48" :state="s" /><span class="ink-label">{{ s }}</span></div></div>`,
  }),
};

export const Asleep: Story = {
  render: () => ({
    components: { AgentAvatar },
    template: `<div class="ink-stage" style="gap: 24px"><div v-for="s in ['idle', 'needs']" :key="s" style="display: flex; flex-direction: column; align-items: center; gap: 10px"><AgentAvatar asleep name="Pike" :size="48" :state="s" /><span class="ink-label">offline{{ s === 'needs' ? ', needs you' : '' }}</span></div></div>`,
  }),
};

export const Aide: Story = {
  render: () => ({
    components: { AgentAvatar },
    template: `<div class="ink-stage" style="gap: 24px"><AgentAvatar name="Chief of Staff" rank="chief" :size="48" /><div v-for="s in ['idle', 'working', 'thinking', 'needs', 'blocked', 'done', 'error']" :key="s" style="display: flex; flex-direction: column; align-items: center; gap: 10px"><AgentAvatar name="Aide" rank="aide" :size="32" :state="s" /><span class="ink-label">{{ s }}</span></div></div>`,
  }),
};

export const Cast: Story = {
  render: () => ({
    components: { AgentAvatar },
    template: `<div class="ink-stage" style="gap: 16px"><AgentAvatar name="Chief of Staff" rank="chief" :size="48" /><AgentAvatar name="Auth" rank="lead" :size="40" /><AgentAvatar name="Billing" rank="lead" :size="40" /><AgentAvatar name="Nova" :size="32" /><AgentAvatar name="Pike" :size="32" /><AgentAvatar name="Wren" :size="32" /><AgentAvatar name="Juno" :size="32" /><AgentAvatar name="Odin" :size="32" mono :animated="false" /></div>`,
  }),
};
