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

/** The lead of a project and one of its aides, in the main colour of the project's logo. */
export const Project: Story = {
  render: () => ({
    components: { AgentAvatar },
    setup: () => ({ logos: ["#76b900", "#4285f4", "#d97757", "#a2aaad", "#ffe01b", "#0a2540"] }),
    template: `<div style="display: flex; flex-direction: column; gap: 24px"><div class="ink-stage" style="gap: 32px"><div v-for="l in logos" :key="l" style="display: flex; align-items: flex-end; gap: 12px"><AgentAvatar name="Rae" rank="project" :color="l" :size="56" /><AgentAvatar name="Sprout" rank="aide" :color="l" :size="32" /></div></div><div class="ink-stage" style="gap: 24px"><div v-for="s in ['idle', 'working', 'thinking', 'needs', 'blocked', 'done', 'error']" :key="s" style="display: flex; flex-direction: column; align-items: center; gap: 10px"><AgentAvatar name="Rae" rank="project" color="#76b900" :size="48" :state="s" /><span class="ink-label">{{ s }}</span></div></div></div>`,
  }),
};

export const Cast: Story = {
  render: () => ({
    components: { AgentAvatar },
    template: `<div class="ink-stage" style="gap: 16px"><AgentAvatar name="Chief of Staff" rank="chief" :size="48" /><AgentAvatar name="Rae" rank="project" color="#76b900" :size="48" /><AgentAvatar name="Blair" rank="lead" color="pink" eyes="tall" wear="megaphone" :size="40" /><AgentAvatar name="Ona" rank="lead" color="pink" wear="flag" :size="32" /><AgentAvatar name="Nova" color="pink" :size="32" /><AgentAvatar name="Pike" color="pink" :size="32" /><AgentAvatar name="Bill" rank="lead" color="teal" eyes="half" wear="money-bag" :size="40" /><AgentAvatar name="Wren" color="teal" :size="32" /><AgentAvatar name="Juno" color="teal" :size="32" /><AgentAvatar name="Odin" rank="lead" wear="chip" :size="40" mono :animated="false" /></div>`,
  }),
};

/** The plain heads. A team's lead has one with a flag in it, and a domain's lead has one until its drawing is there. */
export const Heads: Story = {
  render: () => ({
    components: { AgentAvatar },
    setup: () => ({ heads: window.InkAvatar.spec.roles.lead?.silhouettes }),
    template: `<div class="ink-stage" style="gap: 32px 24px"><div v-for="h in heads" :key="h" style="display: flex; flex-direction: column; align-items: center; gap: 10px"><AgentAvatar :name="h" rank="lead" color="sky" eyes="round" :shape="h" :size="48" wear="flag" /><span class="ink-label">{{ h }}</span></div></div>`,
  }),
};

/** Every drawing a lead can have by name. FACES.md says how another is drawn. */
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
    wear: `<path d="M2.4 11H29.6V18.6A13.6 12.8 0 0 1 2.4 18.6z" fill="body" eyes="20"/><path d="M3.4 9.4C-.4 7.6 -.8 3.2 2.2 .8C4.6 -1.2 8 -1.2 9.8 .2C11 -3 13.4 -4.4 16 -4.4C18.6 -4.4 21 -3 22.2 .2C24 -1.2 27.4 -1.2 29.8 .8C32.8 3.2 32.4 7.6 28.6 9.4V12H3.4Z"/><rect x="1" y="9.4" width="30" height="4.6" rx="1.8"/><path d="M10.4 5.4V8.4M16 3.8V8.4M21.6 5.4V8.4" fill="none" stroke="detail" stroke-width="1.8" stroke-linecap="round"/>`,
  },
};

export const Members: Story = {
  render: () => ({
    components: { AgentAvatar },
    setup: () => ({ ...window.InkAvatar.spec, shapes: window.InkAvatar.spec.roles.member?.silhouettes }),
    template: `<div style="display: flex; flex-direction: column; gap: 24px"><div class="ink-stage" style="gap: 24px"><AgentAvatar v-for="s in shapes" :key="s" :name="s" color="sky" eyes="round" :shape="s" :size="40" /></div><div class="ink-stage" style="gap: 24px"><AgentAvatar v-for="(_, e) in eyes" :key="e" :name="e" color="mint" :eyes="e" shape="ball" :size="40" /></div><div class="ink-stage" style="gap: 24px"><AgentAvatar v-for="(_, c) in colors" :key="c" :name="c" :color="c" eyes="round" shape="ball" :size="40" /></div></div>`,
  }),
};
