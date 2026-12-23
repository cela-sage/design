import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Button from "./button.vue";
import Cue from "./cue.vue";
import Kinetic from "./kinetic.vue";
import Scene from "./scene.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { clock: "loop", length: 5, still: 3 },
  argTypes: { now: { control: { max: 5, min: 0, step: 0.05, type: "range" } } },
  component: Scene,
  render: (args) => ({
    components: { Button, Cue, Kinetic, Scene },
    setup: () => ({ args, out: args.clock === "loop" ? 4.3 : undefined }),
    template: `
      <Scene v-bind="args" style="width: 640px; height: 280px; display: grid; place-content: center; justify-items: center; gap: var(--space-4); text-align: center">
        <Kinetic :at="0.2" :out="out" tag="h1" text="Your team is ready." class="ink-text-display" style="margin: 0; font-weight: 500" />
        <Cue :at="0.7" :out="out" tag="p" class="ink-text-body" style="margin: 0; color: var(--ink-secondary)">Chief of Staff has four leads to hand work to.</Cue>
        <Cue :at="0.95" :out="out" enter="open" style="--clip: inset(0 40% 0 40% round 20px)"><Button variant="primary">Say hello</Button></Cue>
      </Scene>`,
  }),
  title: "Motion/Scene",
} satisfies Meta<typeof Scene>;

export default meta;

/** One line, its reason and its button, each a cue on the same clock. */
export const Playground: Story = {};

/** The browser plays it once and it holds its last frame. This is how a scene ships. */
export const Once: Story = { args: { clock: "once" } };

/** `clock="frame"`: the host says what time it is. Drag `now`; a film sets it from its frame number. */
export const Frame: Story = { args: { clock: "frame", now: 0.6 } };
