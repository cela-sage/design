import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Cue from "./cue.vue";
import Drop from "./drop.vue";
import Liquid from "./liquid.vue";
import Pour from "./pour.vue";
import Scene from "./scene.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { goo: 24 },
  component: Liquid,
  render: (args) => ({
    components: { Drop, Liquid, Scene },
    setup: () => ({ args }),
    template: `
      <Scene clock="loop" :length="5.6" :still="1.7" style="width: 480px; height: 280px">
        <Liquid v-bind="args">
          <Drop v-for="n in 5" :key="n" :from="[60 + 90 * (n - 1), 230]" :x="240" :y="110" :size="36" :at="0.2 + 0.08 * n" :for="1.1" :out="2" :out-for="0.2" leave="shrink" />
          <Drop :x="240" :y="110" :size="72" :at="0.9" :for="0.7" :out="5" :out-for="0.3" />
          <Drop v-for="n in 3" :key="n" :from="[240, 110]" :x="120 * n" :y="220" :size="34" :at="2.6 + 0.08 * n" :for="0.9" :out="4.2" :out-for="0.7" />
        </Liquid>
      </Scene>`,
  }),
  title: "Motion/Liquid",
} satisfies Meta<typeof Liquid>;

export default meta;

/** Five drops join into one, and the one divides into three that flow back. */
export const Playground: Story = {};

/** Ink let go at the top runs down the lines of a chart and lands as a drop in each seat. */
export const Poured: Story = {
  render: () => ({
    components: { Drop, Liquid, Pour, Scene },
    setup: () => ({ SEATS: [90, 240, 390] }),
    template: `
      <Scene clock="loop" :length="3.4" :still="1.6" style="width: 480px; height: 280px">
        <Liquid>
          <Drop :x="240" :y="50" :size="64" :at="0.1" :for="0.6" :out="2.7" />
          <template v-for="(x, index) in SEATS" :key="x">
            <Pour :path="[[240, 50], [240, 130], [x, 130], [x, 220]]" :size="44" :at="0.7 + 0.06 * index" :for="0.6" />
            <Drop :x="x" :y="220" :size="44" :at="1.28 + 0.06 * index" :for="0.5" :out="2.6 + 0.05 * index" />
          </template>
        </Liquid>
      </Scene>`,
  }),
};

/** A wave of ink rises over the scene and the next scene is drawn in the inverse theme. */
export const Wave: Story = {
  render: () => ({
    components: { Cue, Scene },
    template: `
      <Scene clock="loop" :length="4" style="width: 480px; height: 280px; overflow: hidden; border-radius: var(--radius-lg); background: var(--surface)">
        <Cue :at="0.2" :out="1.6" class="ink-text-title" style="position: absolute; inset: 120px 0 auto; text-align: center">Folders in</Cue>
        <Cue :at="1" :for="1.1" :out="3.5" enter="none" class="ink-wave" />
        <Cue :at="1.9" :out="3.4" class="ink-text-title" style="position: absolute; inset: 120px 0 auto; text-align: center; color: var(--canvas)">an organization out</Cue>
      </Scene>`,
  }),
};
