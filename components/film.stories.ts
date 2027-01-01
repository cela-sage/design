import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { useTemplateRef } from "vue";

import type { Agent } from "../utils/agent";

import { firstRun, type FirstRun as Script, type Who } from "../film";
import AgentAvatar from "./agent-avatar.vue";
import Button from "./button.vue";
import Film from "./film.vue";

type Story = StoryObj<typeof meta>;

const team = (color: Agent.Color, names: string[]): Who[] => names.map((name) => ({ color, name }));

const SCRIPT: Script = {
  domains: [
    {
      members: team("orchid", ["Iris", "Hollis", "Juno"]),
      name: "Product",
      who: { name: "Pax", color: "orchid", eyes: "round", rank: "lead", wear: "mushroom" },
    },
    {
      members: team("sky", ["Kai", "Nova", "Remy"]),
      name: "Engineering",
      who: { name: "Wren", color: "sky", eyes: "round", rank: "lead", wear: "cactus" },
    },
    {
      members: team("amber", ["Theo", "Milo", "Sol"]),
      name: "Applied AI",
      who: { name: "Chip", color: "amber", eyes: "round", rank: "lead", wear: "onion" },
    },
    {
      members: team("lime", ["Lena", "Hugo"]),
      name: "Marketing",
      who: { name: "Blair", color: "lime", eyes: "tall", rank: "lead", wear: "tulip" },
    },
  ],
  folders: ["Fernway", "api", "app", "brand", "design", "docs", "website"],
};

const meta = {
  args: { clock: "once", make: (root) => firstRun(root, SCRIPT) },
  argTypes: { make: { control: false }, now: { control: { max: 8.5, min: 0, step: 0.02, type: "range" } } },
  component: Film,
  parameters: { layout: "fullscreen" },
  render: (args) => ({
    components: { AgentAvatar, Button, Film },
    setup: () => {
      const film = useTemplateRef<InstanceType<typeof Film>>("film");
      return { args, replay: () => film.value?.replay() };
    },
    template: `
      <Film ref="film" v-bind="args" style="height: 100vh; min-height: 640px; background: var(--canvas); color: var(--ink)">
        <div style="position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; text-align: center">
          <div data-film="face" style="line-height: 0"><AgentAvatar name="Chief of Staff" rank="chief" :size="160" /></div>
          <div data-film="name" style="margin-top: var(--space-6); font-size: 36px; line-height: 44px; font-weight: 500; letter-spacing: -0.03em">Sidecar</div>
          <h1 data-film="title" class="ink-text-display-xl" style="margin: var(--space-12) 0 0; font-weight: 500; white-space: nowrap">Folders in, an organization out.</h1>
          <p data-film="lead" class="ink-text-body-lg" style="margin: var(--space-4) 0 0; color: var(--ink-secondary)">Pick the folders of one project. Sidecar reads them and proposes how the work divides.</p>
          <div data-film="go" style="margin-top: var(--space-8)"><Button variant="primary" size="lg" @click="replay">Play it again</Button></div>
        </div>
      </Film>`,
  }),
  title: "Motion/Film",
} satisfies Meta<typeof Film>;

export default meta;

/** The first run: folders fall into one drop, the drop pours out an organization, and it lands on the screen the person starts from. Nothing the person presses changes its pace. */
export const FirstRun: Story = {};

/** `clock="frame"`: drag `now` to see any moment. The same call renders it for a video, frame by frame. */
export const Frame: Story = { args: { clock: "frame", now: 3.6 } };
