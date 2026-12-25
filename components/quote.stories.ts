import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Bubble from "./bubble.vue";
import Quote from "./quote.vue";

type Story = StoryObj<typeof meta>;

const PASSAGE =
  "Hill shading: light and shadow between the lines. It looked good on flat ground, and on steep ground the trail names got hard to read. Off the shadow they stay clear at every zoom.";

const meta = {
  args: { default: PASSAGE },
  component: Quote,
  render: (args) => ({
    components: { Quote },
    setup: () => ({ args }),
    template: `<div style="max-width: 420px"><Quote v-bind="args">{{ args.default }}</Quote></div>`,
  }),
  title: "Sidecar/Quote",
} satisfies Meta<typeof Quote>;

export default meta;

export const Playground: Story = {};

export const InAChat: Story = {
  parameters: { layout: "fullscreen" },
  render: () => ({
    components: { Bubble, Quote },
    template: `
      <div style="box-sizing: border-box; padding: 24px; display: flex; flex-direction: column; gap: 12px; container-type: inline-size; background: var(--surface); --ink-who: var(--agent-violet)">
        <Bubble>${PASSAGE}</Bubble>
        <Bubble side="mine">
          <Quote linked>on steep ground the trail names got hard to read</Quote>
          <p style="margin: 8px 0 0">which ones?</p>
        </Bubble>
        <Bubble>
          <Quote>which ones?</Quote>
          <p style="margin: 8px 0 0">the three on the north side, where the shadow is darkest</p>
        </Bubble>
      </div>`,
  }),
};

export const CutToTwoLines: Story = {
  args: { lines: 2, size: "sm" },
};
