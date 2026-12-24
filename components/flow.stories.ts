import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import { Space } from "../utils/space";
import AgentAvatar from "./agent-avatar.vue";
import Blot from "./blot.vue";
import Button from "./button.vue";
import Flow from "./flow.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  component: Flow,
  title: "Motion/Flow",
} satisfies Meta<typeof Flow>;

export default meta;

const DROPS = [28, 40, 34, 46, 30];

/** Press a drop and it falls into the agent. Press where it was and it comes back out. Press fast: nothing waits, and nothing starts over. */
export const Playground: Story = {
  render: () => ({
    components: { AgentAvatar, Blot, Flow },
    setup: () => {
      const given = ref<number[]>([]);
      const press = (drop: number): Promise<void> =>
        Space.flow(() => {
          given.value = given.value.includes(drop)
            ? given.value.filter((other) => other !== drop)
            : [...given.value, drop];
        });
      return { DROPS, given, press };
    },
    template: `
      <Flow style="width: 480px; height: 280px">
        <div style="display: flex; justify-content: space-between">
          <button v-for="(size, drop) in DROPS" :key="drop" type="button" :aria-label="'Drop ' + (drop + 1)" :aria-pressed="given.includes(drop)" @click="press(drop)"
            style="appearance: none; display: grid; place-items: center; width: 80px; height: 80px; border: 0; border-radius: 999px; background: var(--surface); cursor: pointer">
            <Blot v-if="!given.includes(drop)" :id="'drop-' + drop" from="agent" :style="{ width: size + 'px' }" />
          </button>
        </div>
        <div style="position: absolute; inset: 140px 0 0; display: grid; place-items: center">
          <Blot id="agent"><AgentAvatar name="Chief of Staff" rank="chief" :size="Math.round(72 * Math.sqrt(1 + 0.16 * given.length))" /></Blot>
        </div>
      </Flow>`,
  }),
};

const TEAM = ["Wren", "Juno", "Otis"];

/** One agent becomes four: ink runs out of it and lands as each of them, in their own colour. */
export const Poured: Story = {
  render: () => ({
    components: { AgentAvatar, Blot, Button, Flow },
    setup: () => {
      const isOut = ref(false);
      const press = (): Promise<void> =>
        Space.flow(() => {
          isOut.value = !isOut.value;
        });
      return { isOut, press, TEAM };
    },
    template: `
      <Flow style="box-sizing: border-box; width: 480px; height: 340px; padding-top: 24px; text-align: center">
        <Blot id="chief"><AgentAvatar name="Chief of Staff" rank="chief" :size="isOut ? 56 : 88" /></Blot>
        <div style="position: absolute; inset: 200px 0 auto; display: flex; justify-content: space-around">
          <span v-for="(name, index) in TEAM" :key="name" style="width: 56px; height: 56px">
            <Blot v-if="isOut" :id="name" from="chief" pour :at="0.2 + 0.09 * index"><AgentAvatar :name="name" rank="lead" :size="56" /></Blot>
          </span>
        </div>
        <Button style="position: absolute; inset: auto 0 0; margin: auto; width: fit-content" @click="press">{{ isOut ? "Take them back" : "Make a team" }}</Button>
      </Flow>`,
  }),
};
