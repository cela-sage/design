<script lang="ts" setup>
import { computed, useId } from "vue";

import type { IconName } from "../utils/icons";

import Icon from "./icon.vue";

type Kind = "edit" | "read" | "run" | "search" | "think" | "web";
type Status = "error" | "ok" | "running";

const TOOLS: Record<Kind, [IconName, string]> = {
  edit: ["pencil", "Edit"],
  read: ["file", "Read"],
  run: ["terminal", "Run"],
  search: ["search", "Search"],
  think: ["spark", "Think"],
  web: ["globe", "Web"],
};
const STATUS: Record<Status, string> = { error: "Failed", ok: "Done", running: "Running" };

const {
  duration,
  id: given,
  kind = "run",
  label,
  status = "ok",
  target,
} = defineProps<{
  duration?: string;
  id?: string;
  kind?: Kind;
  label?: string;
  status?: Status;
  target: string;
}>();

const open = defineModel<boolean>("open", { default: false });
const id = given ?? useId();
const tool = computed(() => TOOLS[kind]);
</script>

<template>
  <div :class="`ink-tool--${status}`" class="ink-tool">
    <component
      :is="$slots.default ? 'button' : 'div'"
      :aria-controls="$slots.default ? id : undefined"
      :aria-expanded="$slots.default ? open : undefined"
      :type="$slots.default ? 'button' : undefined"
      class="ink-tool__head"
      @click="$slots.default ? (open = !open) : undefined"
    >
      <Icon :name="tool[0]" />
      <span class="ink-tool__label">{{ label ?? tool[1] }}</span>
      <span class="ink-tool__target">{{ target }}</span>
      <span class="ink-tool__status">
        <span v-if="status === 'running'" aria-hidden="true" class="ink-tool__dot" />
        <Icon v-else :name="status === 'error' ? 'x' : 'check'" :size="12" />
        <span class="ink-sr">{{ STATUS[status] }}</span>
      </span>
      <span v-if="duration" class="ink-tool__time">{{ duration }}</span>
      <span class="ink-tool__chev">
        <Icon v-if="$slots.default" :name="open ? 'chevronDown' : 'chevronRight'" :size="12" />
      </span>
    </component>
    <div v-if="$slots.default && open" :id="id" class="ink-tool__body"><slot /></div>
  </div>
</template>
