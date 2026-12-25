import type { Meta, StoryObj } from "@storybook/vue3-vite";

import IconButton from "./icon-button.vue";
import MenuBack from "./menu-back.vue";
import MenuField from "./menu-field.vue";
import MenuHead from "./menu-head.vue";
import MenuItem from "./menu-item.vue";
import MenuLabel from "./menu-label.vue";
import MenuList from "./menu-list.vue";
import MenuSeparator from "./menu-separator.vue";
import Popover from "./popover.vue";
import StateMark from "./state-mark.vue";

type Story = StoryObj<typeof meta>;

const inPopover = (rows: string) => ({
  components: {
    IconButton,
    MenuBack,
    MenuField,
    MenuHead,
    MenuItem,
    MenuLabel,
    MenuList,
    MenuSeparator,
    Popover,
    StateMark,
  },
  template: `
    <div style="height: 360px">
      <Popover align="end" :open="true">
        <template #trigger><IconButton icon="more" label="More" /></template>
        ${rows}
      </Popover>
    </div>`,
});

const meta = {
  args: { autofocus: false, label: "More" },
  component: MenuList,
  render: (args) => ({
    ...inPopover(`
      <MenuList v-bind="args">
        <MenuField label="Filter the actions" />
        <MenuItem kbd="⌘T">Light theme</MenuItem>
        <MenuItem opens>Model<template #end><span>Opus</span></template></MenuItem>
        <MenuSeparator />
        <MenuLabel>Chat detail</MenuLabel>
        <MenuItem :checked="false" radio detail="Your messages and Claude's answers">Answers</MenuItem>
        <MenuItem :checked="true" radio detail="The chat with its tool calls tidied up">Default</MenuItem>
        <MenuSeparator />
        <MenuItem danger>Stop all agents</MenuItem>
      </MenuList>`),
    setup: () => ({ args }),
  }),
  title: "Overlays/MenuList",
} satisfies Meta<typeof MenuList>;

export default meta;

export const Playground: Story = {};

export const PickUnderBack: Story = {
  args: { label: "Model", rows: 4 },
  render: (args) => ({
    ...inPopover(`
      <MenuList v-bind="args">
        <MenuBack label="Model"><MenuField label="Filter the models" /></MenuBack>
        <MenuItem :checked="false" radio detail="The quickest, for small jobs">Haiku</MenuItem>
        <MenuItem :checked="false" radio detail="Fast, for most work">Sonnet</MenuItem>
        <MenuItem :checked="false" radio detail="Sonnet with a larger context">Sonnet 1M</MenuItem>
        <MenuItem :checked="true" radio detail="The strongest, for open judgement">Opus</MenuItem>
        <MenuItem :checked="false" radio detail="Opus with a larger context">Opus 1M</MenuItem>
        <MenuItem :checked="false" disabled radio detail="Retired">Opus 4.1</MenuItem>
      </MenuList>`),
    setup: () => ({ args }),
  }),
};

export const PickUnderHead: Story = {
  args: { label: "Icon", rows: 4 },
  render: (args) => ({
    ...inPopover(`
      <MenuList v-bind="args">
        <MenuHead><MenuField label="Filter the icons" /></MenuHead>
        <MenuItem :checked="false" icon="board" radio>Board</MenuItem>
        <MenuItem :checked="true" icon="folder" radio>Folder</MenuItem>
        <MenuItem :checked="false" icon="leaf" radio>Leaf</MenuItem>
        <MenuItem :checked="false" icon="palette" radio>Palette</MenuItem>
        <MenuItem :checked="false" icon="ticket" radio>Ticket</MenuItem>
      </MenuList>`),
    setup: () => ({ args }),
  }),
};

export const EveryRow: Story = {
  args: { label: "View" },
  render: (args) => ({
    ...inPopover(`
      <MenuList v-bind="args">
        <MenuItem current icon="board">Board</MenuItem>
        <MenuItem icon="history">History</MenuItem>
        <MenuSeparator />
        <MenuItem :checked="true">Show done tickets</MenuItem>
        <MenuItem :checked="false">Show archived tickets</MenuItem>
        <MenuSeparator />
        <MenuLabel>Agents</MenuLabel>
        <MenuItem><template #lead><StateMark color="sky" state="working" /></template>Nova</MenuItem>
        <MenuItem><template #lead><StateMark state="needs" /></template>Ada</MenuItem>
        <MenuSeparator />
        <MenuItem disabled opens>Move to another team</MenuItem>
      </MenuList>`),
    setup: () => ({ args }),
  }),
};
