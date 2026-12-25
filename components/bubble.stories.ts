import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { ref } from "vue";

import Bubble from "./bubble.vue";
import Button from "./button.vue";
import IconButton from "./icon-button.vue";
import type { ReactionItem } from "./reaction.vue";
import Tooltip from "./tooltip.vue";

type Story = StoryObj<typeof meta>;

const CHAT =
  "box-sizing: border-box; padding: 24px; display: flex; flex-direction: column; gap: 3px; container-type: inline-size; background: var(--surface)";

const meta = {
  args: { color: "teal", side: "theirs" },
  component: Bubble,
  parameters: { layout: "fullscreen" },
  render: (args) => ({
    components: { Bubble },
    setup: () => ({ args }),
    template: `<div style="${CHAT}"><Bubble v-bind="args">sign-in is limited to five tries now</Bubble></div>`,
  }),
  title: "Sidecar/Bubble",
} satisfies Meta<typeof Bubble>;

export default meta;

export const Playground: Story = {};

export const AChat: Story = {
  render: () => ({
    components: { Bubble, IconButton, Tooltip },
    setup: () => {
      const reactions = ref<ReactionItem[]>([{ emoji: "👍", names: "You", own: true }]);
      const react = (): void => {
        reactions.value = reactions.value.length ? [] : [{ emoji: "👍", names: "You", own: true }];
      };
      return { react, reactions };
    },
    template: `
      <div style="${CHAT}; --ink-who: var(--agent-teal)">
        <Bubble side="mine">can a locked account still reset its password?</Bubble>
        <Bubble below style="margin-top: 12px">yes</Bubble>
        <Bubble above below :reactions="reactions" @react="react">
          the lock only covers sign-in, so the reset link keeps working for an hour
          <template #aside>
            <Tooltip label="React"><IconButton icon="heart" label="React" size="sm" @click="react" /></Tooltip>
            <Tooltip label="Reply"><IconButton icon="textQuote" label="Reply" size="sm" /></Tooltip>
          </template>
        </Bubble>
        <Bubble above>want me to write that on the sign-in page?</Bubble>
        <Bubble :reactions="[{ emoji: '🔥', names: 'Nova' }]" side="mine" style="margin-top: 12px">yes please</Bubble>
      </div>`,
  }),
};

export const Arriving: Story = {
  render: () => ({
    components: { Bubble, Button },
    setup: () => {
      const said = ref<("mine" | "theirs")[]>([]);
      return { said };
    },
    template: `
      <div style="${CHAT}; --ink-who: var(--agent-teal)">
        <Bubble v-for="(side, at) in said" :key="at" arriving :side="side" style="margin-top: 12px">
          {{ side === "mine" ? "how's the offline map going?" : "both regions download now" }}
        </Bubble>
        <div style="display: flex; gap: 8px; margin-top: 24px">
          <Button size="sm" @click="said.push('mine')">Send one</Button>
          <Button size="sm" @click="said.push('theirs')">Get one</Button>
        </div>
      </div>`,
  }),
};

export const SomethingAttached: Story = {
  render: () => ({
    components: { Bubble, Button },
    template: `
      <div style="${CHAT}; --ink-who: var(--agent-violet)">
        <Bubble below>here is the draft, it goes out when you say so</Bubble>
        <Bubble above>
          and the button it adds
          <template #attached>
            <div style="display: grid; place-items: center; height: 120px; border-radius: 12px; background: var(--surface); --ink-fill: var(--surface-raised)">
              <Button>Reset your password</Button>
            </div>
          </template>
        </Bubble>
      </div>`,
  }),
};

export const Wide: Story = {
  render: () => ({
    components: { Bubble },
    template: `
      <div style="${CHAT}">
        <Bubble color="amber" wide>
          The limit holds for every way in: the form, the app and the API. A sixth wrong try locks the account for 15 minutes, and the lock is on the account, so a second device meets it too. The reset link keeps working for an hour.
        </Bubble>
      </div>`,
  }),
};

export const Marked: Story = { args: { marked: true } };
