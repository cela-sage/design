import type { Meta, StoryObj } from "@storybook/vue3-vite";

import "../utils/ink-avatar.js";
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
    template: `<div class="ink-stage" style="gap: 16px"><AgentAvatar name="Chief of Staff" rank="chief" :size="48" /><AgentAvatar name="Blair" rank="lead" color="pink" eyes="tall" wear="megaphone" :size="40" /><AgentAvatar name="Ona" rank="lead" color="pink" wear="flag" :size="32" /><AgentAvatar name="Nova" color="pink" :size="32" /><AgentAvatar name="Pike" color="pink" :size="32" /><AgentAvatar name="Bill" rank="lead" color="teal" eyes="half" wear="coin" :size="40" /><AgentAvatar name="Wren" color="teal" :size="32" /><AgentAvatar name="Juno" color="teal" :size="32" /><AgentAvatar name="Odin" rank="lead" wear="chip" :size="40" mono :animated="false" /></div>`,
  }),
};

/** Every object a lead can wear by name. FACES.md says how another is drawn. */
export const Objects: Story = {
  render: () => ({
    components: { AgentAvatar },
    setup: () => ({ objects: Object.keys(window.InkAvatar.spec.objects) }),
    template: `<div class="ink-stage" style="gap: 32px 24px"><div v-for="o in objects" :key="o" style="display: flex; flex-direction: column; align-items: center; gap: 10px"><AgentAvatar :name="o" rank="lead" :size="48" :wear="o" /><span class="ink-label">{{ o }}</span></div></div>`,
  }),
};

/** A lead can wear a drawing that is not in the set, passed as its markup. */
export const Drawn: Story = {
  args: {
    color: "lemon",
    eyes: "round",
    name: "Basil",
    rank: "lead",
    wear: `<path d="M8.6 16V10.6C5.4 10 4.2 7.6 5 5.4C5.9 3 8.6 2.4 10.6 3.4C11.6 1.4 13.6 .6 16 .6C18.4 .6 20.4 1.4 21.4 3.4C23.4 2.4 26.1 3 27 5.4C27.8 7.6 26.6 10 23.4 10.6V16Z"/><rect x="8.6" y="11.4" width="14.8" height="1.8" fill="detail"/>`,
  },
};

export const Members: Story = {
  render: () => ({
    components: { AgentAvatar },
    setup: () => ({ ...window.InkAvatar.spec, shapes: window.InkAvatar.spec.roles.member?.silhouettes }),
    template: `<div style="display: flex; flex-direction: column; gap: 24px"><div class="ink-stage" style="gap: 24px"><AgentAvatar v-for="s in shapes" :key="s" :name="s" color="sky" eyes="round" :shape="s" :size="40" /></div><div class="ink-stage" style="gap: 24px"><AgentAvatar v-for="(_, e) in eyes" :key="e" :name="e" color="mint" :eyes="e" shape="ball" :size="40" /></div><div class="ink-stage" style="gap: 24px"><AgentAvatar v-for="(_, c) in colors" :key="c" :name="c" :color="c" eyes="round" shape="ball" :size="40" /></div></div>`,
  }),
};
