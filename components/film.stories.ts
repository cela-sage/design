import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { useTemplateRef } from "vue";

import { firstRun, type FirstRun as Script } from "../film";
import AgentAvatar from "./agent-avatar.vue";
import Button from "./button.vue";
import Film from "./film.vue";

type Story = StoryObj<typeof meta>;

const SCRIPT: Script = {
  domains: [
    {
      members: [{ name: "Iris" }, { name: "Otto" }, { name: "Juno" }],
      name: "Product",
      who: { name: "Maya", rank: "lead" },
    },
    {
      members: [{ name: "Kai" }, { name: "Nova" }, { name: "Remy" }],
      name: "Engineering",
      who: { name: "Theo", rank: "lead" },
    },
    {
      members: [{ name: "Wren" }, { name: "Milo" }, { name: "Sol" }],
      name: "Applied AI",
      who: { name: "Ada", rank: "lead" },
    },
    { members: [{ name: "Lena" }, { name: "Hugo" }], name: "Marketing", who: { name: "Noor", rank: "lead" } },
  ],
  folders: ["Cela", "cela", "cli", "design", "sage", "sidecar", "sites"],
};

const meta = {
  args: { clock: "once", make: (root) => firstRun(root, SCRIPT) },
  argTypes: { make: { control: false }, now: { control: { max: 7.1, min: 0, step: 0.02, type: "range" } } },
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
