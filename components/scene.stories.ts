import type { Meta, StoryObj } from "@storybook/vue3-vite";

import AgentAvatar from "./agent-avatar.vue";
import Button from "./button.vue";
import Count from "./count.vue";
import Cue from "./cue.vue";
import Drop from "./drop.vue";
import Icon from "./icon.vue";
import Kinetic from "./kinetic.vue";
import Liquid from "./liquid.vue";
import Scene from "./scene.vue";

type Story = StoryObj<typeof meta>;

/** The first run of the sidecar: folders come in, melt into one drop, the drop divides into an organization, and all of it flows back into the Chief of Staff. */
const ROOT: [number, number] = [500, 150];
const FOLDERS = [
  { name: "Cela", x: 215, y: 300 },
  { name: "cela", x: 405, y: 300 },
  { name: "cli", x: 595, y: 300 },
  { name: "design", x: 785, y: 300 },
  { name: "sage", x: 310, y: 372 },
  { name: "sidecar", x: 500, y: 372 },
  { name: "sites", x: 690, y: 372 },
];
const DOMAINS = [
  { name: "Product", teams: 3, x: 200 },
  { name: "Engineering", teams: 3, x: 400 },
  { name: "Applied AI", teams: 3, x: 600 },
  { name: "Marketing", teams: 2, x: 800 },
];
const DOMAIN_Y = 330;
const TEAM_Y = 408;

const meta = {
  args: { clock: "loop", length: 12, still: 10 },
  argTypes: { now: { control: { max: 12, min: 0, step: 0.05, type: "range" } } },
  component: Scene,
  parameters: { layout: "fullscreen" },
  render: (args) => ({
    components: { AgentAvatar, Button, Count, Cue, Drop, Icon, Kinetic, Liquid, Scene },
    setup: () => {
      const end = args.clock === "loop" ? 11.3 : undefined;
      const teamX = (x: number, teams: number, index: number): number => x + (index - (teams - 1) / 2) * 34;
      return { args, DOMAIN_Y, DOMAINS, end, FOLDERS, ROOT, TEAM_Y, teamX };
    },
    template: `
      <div style="display: grid; place-items: center; box-sizing: border-box; min-height: 100vh; padding: 48px; background: var(--canvas); color: var(--ink)">
        <Scene v-bind="args" style="width: 1000px; height: 560px">
          <div class="ink-label" style="position: absolute; top: 0; right: 0; display: grid; justify-items: end">
            <Cue :at="0.5" :out="3.9" tag="span" style="grid-area: 1 / 1; --dy: 0px"><Count :at="0.6" :for="1.6" :to="7" style="color: var(--ink)" /> folders read</Cue>
            <Cue :at="5.3" :out="6.5" tag="span" style="grid-area: 1 / 1; --dy: 0px"><Count :at="5.3" :for="0.9" :to="11" style="color: var(--ink)" /> teams proposed</Cue>
          </div>

          <Cue
            v-for="(folder, index) in FOLDERS" :key="folder.name"
            :at="0.5 + 0.12 * index" :for="0.7" :out="2.5 + 0.06 * index" :out-for="0.5" leave="melt" tag="span"
            :style="{ position: 'absolute', left: folder.x + 'px', top: folder.y + 'px', translate: '-50% -50%', '--dx': (folder.x - 500) * 0.3 + 'px', '--dy': '64px' }"
            style="display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px 0 12px; border-radius: var(--radius-md); background: var(--surface-raised); font-family: var(--font-mono); font-size: 12.5px"
          ><Icon name="folder" style="color: var(--ink-secondary)" />{{ folder.name }}</Cue>

          <svg width="1000" height="560" viewBox="0 0 1000 560" fill="none" aria-hidden="true" style="position: absolute; inset: 0; stroke: var(--line-strong)">
            <Cue
              v-for="(domain, index) in DOMAINS" :key="domain.name"
              :at="4.75 + 0.07 * index" :for="0.6" :out="6.45" :out-for="0.3" enter="draw" tag="path" pathLength="1"
              :d="'M' + ROOT[0] + ' ' + ROOT[1] + ' L' + domain.x + ' ' + DOMAIN_Y"
            />
          </svg>

          <Liquid :goo="6">
            <Drop
              v-for="(folder, index) in FOLDERS" :key="folder.name"
              :from="[folder.x, folder.y]" :x="ROOT[0]" :y="ROOT[1]" :size="34"
              :at="2.55 + 0.06 * index" :for="1.25" :out="4" :out-for="0.2" leave="shrink"
            />
            <Drop :x="ROOT[0]" :y="ROOT[1]" :size="64" :at="3.05" :for="1.2" :out="7.3" :out-for="0.3" leave="fade" />
            <template v-for="(domain, index) in DOMAINS" :key="domain.name">
              <Drop :from="ROOT" :x="domain.x" :y="DOMAIN_Y" :size="30" :at="4.3 + 0.07 * index" :for="1" :out="6.7 + 0.05 * index" :out-for="0.6" />
              <Drop
                v-for="team in domain.teams" :key="team"
                :from="[domain.x, DOMAIN_Y]" :x="teamX(domain.x, domain.teams, team - 1)" :y="TEAM_Y" :size="22"
                :at="5.3 + 0.07 * index + 0.05 * (team - 1)" :for="0.75" :out="6.35 + 0.03 * (team - 1)" :out-for="0.5"
              />
            </template>
          </Liquid>

          <Cue
            v-for="(domain, index) in DOMAINS" :key="domain.name"
            :at="5.55 + 0.07 * index" :for="0.5" :out="6.35" :out-for="0.3" tag="span"
            :style="{ position: 'absolute', left: domain.x + 'px', top: TEAM_Y + 30 + 'px', translate: '-50% 0' }"
            style="font-size: 13px; line-height: 18px; font-weight: 500; white-space: nowrap"
          >{{ domain.name }}</Cue>

          <div aria-hidden="true" style="position: absolute; inset: 0 0 auto; text-align: center; font-size: 44px; line-height: 48px; letter-spacing: -0.02em; white-space: nowrap">
            <Kinetic :at="0.4" :out="6.85" tag="div" text="Folders in," />
            <Kinetic :at="4.35" :out="6.9" tag="div" text="an organization out." />
          </div>

          <Cue :at="7.15" :for="0.45" :out="end" style="position: absolute; left: 468px; top: 118px; --dy: 0px; --s0: 0.7">
            <AgentAvatar name="Chief of Staff" rank="chief" :size="64" follow="pointer" />
          </Cue>
          <Kinetic :at="7.45" :stagger="0.06" :out="end" tag="h1" text="Folders in, an organization out." class="ink-text-title" style="position: absolute; inset: 198px 0 auto; margin: 0; text-align: center" />
          <Cue :at="7.9" :out="end" tag="p" class="ink-text-body" style="position: absolute; left: 260px; top: 246px; width: 480px; margin: 0; text-align: center; color: var(--ink-secondary)">
            Pick the folders of one project, Sidecar reads them and proposes how the work divides.
          </Cue>
          <Cue :at="8.1" :out="end" style="position: absolute; inset: 304px 0 auto; display: flex; justify-content: center">
            <Button variant="primary" kbd="⌘O">Choose folders</Button>
          </Cue>
        </Scene>
      </div>`,
  }),
  title: "Motion/Scene",
} satisfies Meta<typeof Scene>;

export default meta;

/** Folders become an organization, then the Chief of Staff. `clock="loop"` plays it again and again. */
export const FirstRun: Story = {};

/** The browser plays it once and it holds on the Chief of Staff. This is how a first run ships. */
export const Once: Story = { args: { clock: "once" } };

/** `clock="frame"`: the host says what time it is. Drag `now`; a film sets it from its frame number. */
export const Frame: Story = { args: { clock: "frame", now: 5.9 } };
