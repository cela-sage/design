import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Composer from "./composer.vue";
import MenuItem from "./menu-item.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { attach: true, hint: "↵ to send", placeholder: "Hand something over, or ask" },
  component: Composer,
  render: (args) => ({
    components: { Composer },
    setup: () => ({ args }),
    template: `<div style="width: 560px"><Composer v-bind="args" /></div>`,
  }),
  title: "Input/Composer",
} satisfies Meta<typeof Composer>;

export default meta;

export const Playground: Story = {};

/** `#start` is the face of who hears it, and what it needs rises out of its top edge in `#tray`. */
export const Tray: Story = {
  args: { attach: false, hint: "⌘K", placeholder: "Ask Chief of Staff", trayOpen: true },
  render: (args) => ({
    components: { AgentAvatar, Composer, MenuItem },
    setup: () => ({ args, face: Agent.face({ name: "Chief of Staff", rank: "chief" }) }),
    template: `<div style="width: 560px">
      <Composer v-bind="args">
        <template #start><AgentAvatar v-bind="face" :size="24" /></template>
        <template #tray>
          <div role="menu"><MenuItem icon="appWindow">Go to Fernway</MenuItem><MenuItem icon="appWindow">Go to Sites</MenuItem></div>
        </template>
      </Composer>
    </div>`,
  }),
};

/** `float` lifts it off a surface of its own grey, such as the code it stands in. */
export const Float: Story = {
  args: { attach: false, float: true, hint: undefined, placeholder: "Say what to change" },
  render: (args) => ({
    components: { Composer },
    setup: () => ({ args }),
    template: `<div style="width: 560px; padding: 32px; background: var(--surface-raised)"><Composer v-bind="args" /></div>`,
  }),
};
