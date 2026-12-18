import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { ref } from "vue";

import Button from "./button.vue";
import Cue from "./cue.vue";
import Fold from "./fold.vue";
import Icon from "./icon.vue";
import IconButton from "./icon-button.vue";
import Kinetic from "./kinetic.vue";
import Scene from "./scene.vue";

type Story = StoryObj<typeof meta>;

const FOLDERS = ["Cela", "cela", "cli", "design", "sage", "sidecar"].map((name, index) => ({
  name,
  path: index ? `~/Notes/projects/Cela/${name}` : "~/Notes/projects/Cela",
}));

const meta = {
  args: { open: true },
  component: Fold,
  render: (args) => ({
    components: { Button, Fold },
    setup: () => ({ args }),
    template: `
      <div style="width: 360px">
        <Fold v-bind="args">
          <p style="margin: 0; padding: var(--space-3) 0">A row that folds shut in place. The line below closes up as it goes.</p>
        </Fold>
        <p style="margin: 0; padding: var(--space-3) 0; color: var(--ink-secondary)">The next row</p>
        <Button @click="args.open = !args.open">{{ args.open ? "Fold" : "Open" }}</Button>
      </div>`,
  }),
  title: "Motion/Fold",
} satisfies Meta<typeof Fold>;

export default meta;

export const Playground: Story = {};

/** A list that arrives row by row and changes in place: the mark swells, the name rises through its mask, the rest fades in, 0.08 s apart. A removed row folds shut, and Add a folder opens the last one again where it was, its parts arriving as it opens. */
export const List: Story = {
  parameters: { layout: "centered" },
  render: () => ({
    components: { Cue, Fold, Icon, IconButton, Kinetic, Scene },
    setup: () => {
      const gone = ref<string[]>([]);
      const arrived = ref(false);
      const at = (index: number): number => (arrived.value ? 0 : 0.15 + index * 0.08);
      const remove = (name: string): void => {
        gone.value = [...gone.value, name];
      };
      const restore = (): void => {
        gone.value = gone.value.slice(0, -1);
      };
      return { arrived, at, FOLDERS, gone, remove, restore };
    },
    template: `
      <Scene :length="1.6" @end="arrived = true" style="box-sizing: border-box; width: 480px; padding: var(--space-3); border-radius: var(--radius-xl); background: var(--surface-raised); --ink-fill: var(--surface)">
        <TransitionGroup name="ink-fold">
          <Fold v-for="(folder, index) in FOLDERS.filter((folder) => !gone.includes(folder.name))" :key="folder.name">
            <div style="display: flex; align-items: center; gap: var(--space-3); min-height: 44px; padding: var(--space-2) var(--space-3)">
              <Cue :at="at(FOLDERS.indexOf(folder))" enter="swell" style="display: grid; place-items: center; width: 32px; height: 32px; border-radius: var(--radius-md); background: var(--ink-fill)"><Icon name="folder" /></Cue>
              <div style="flex: 1; min-width: 0">
                <Kinetic :at="at(FOLDERS.indexOf(folder)) + 0.05" :text="folder.name" tag="div" style="margin: 0; font-weight: 500" />
                <Cue :at="at(FOLDERS.indexOf(folder)) + 0.15" style="color: var(--ink-secondary); font-family: var(--font-mono); font-size: 12px">{{ folder.path }}</Cue>
              </div>
              <Cue :at="at(FOLDERS.indexOf(folder)) + 0.25"><IconButton icon="x" :label="'Remove ' + folder.name" size="sm" @click="remove(folder.name)" /></Cue>
            </div>
          </Fold>
        </TransitionGroup>
        <Cue :at="at(FOLDERS.length) + 0.1">
          <button type="button" @click="restore" style="appearance: none; display: flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-3); border: 0; background: none; color: var(--ink-secondary); font: inherit; cursor: pointer"><Icon name="plus" />Add a folder</button>
        </Cue>
      </Scene>`,
  }),
};
