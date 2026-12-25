<script lang="ts" setup>
import { useId } from "vue";

import Icon from "./icon.vue";
import MenuItem from "./menu-item.vue";
import MenuList from "./menu-list.vue";
import MenuSeparator from "./menu-separator.vue";
import Popover from "./popover.vue";

export interface MenuAction {
  danger?: boolean;
  disabled?: boolean;
  id: string;
  kbd?: string;
  label: string;
}
export type MenuEntry = { separator: true } | MenuAction;

const {
  align,
  ariaLabel = "More actions",
  id: given,
  items,
  label,
  size = "md",
  variant = "secondary",
} = defineProps<{
  align?: "end" | "start";
  ariaLabel?: string;
  id?: string;
  items: MenuEntry[];
  label?: string;
  size?: "lg" | "md" | "sm";
  variant?: "ghost" | "primary" | "secondary";
}>();

const emit = defineEmits<{ select: [id: string] }>();

const open = defineModel<boolean>("open", { default: false });
const id = given ?? useId();

const choose = (item: MenuAction, close: () => void): void => {
  close();
  emit("select", item.id);
};
</script>

<template>
  <Popover v-model:open="open" :align="align ?? (label ? 'start' : 'end')">
    <template #trigger>
      <button
        :aria-controls="open ? id : undefined"
        :aria-expanded="open"
        :aria-label="label ? undefined : ariaLabel"
        :class="[`ink-btn--${variant}`, `ink-btn--${size}`, { 'ink-btn--icon': !label }]"
        aria-haspopup="menu"
        class="ink-btn"
        type="button"
        @keydown.down.prevent="open = true"
      >
        {{ label }}
        <Icon :name="label ? 'chevronDown' : 'more'" />
      </button>
    </template>
    <template #default="{ close }">
      <MenuList :id="id" :label="label ?? ariaLabel">
        <template v-for="(item, index) in items" :key="'separator' in item ? `separator-${index}` : item.id">
          <MenuSeparator v-if="'separator' in item" />
          <MenuItem v-else :danger="item.danger" :disabled="item.disabled" :kbd="item.kbd" @click="choose(item, close)">
            {{ item.label }}
          </MenuItem>
        </template>
      </MenuList>
    </template>
  </Popover>
</template>
