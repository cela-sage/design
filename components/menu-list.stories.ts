import type { Meta, StoryObj } from "@storybook/vue3-vite";

import IconButton from "./icon-button.vue";
import MenuField from "./menu-field.vue";
import MenuItem from "./menu-item.vue";
import MenuLabel from "./menu-label.vue";
import MenuList from "./menu-list.vue";
import MenuSeparator from "./menu-separator.vue";
import Popover from "./popover.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { autofocus: false, label: "More" },
  component: MenuList,
  render: (args) => ({
    components: { IconButton, MenuField, MenuItem, MenuLabel, MenuList, MenuSeparator, Popover },
    setup: () => ({ args }),
    template: `
      <div style="height: 360px">
        <Popover :open="true">
          <template #trigger><IconButton icon="more" label="More" /></template>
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
          </MenuList>
        </Popover>
      </div>`,
  }),
  title: "Overlays/MenuList",
} satisfies Meta<typeof MenuList>;

export default meta;

export const Playground: Story = {};
