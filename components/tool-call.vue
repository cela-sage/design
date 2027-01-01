<script lang="ts" setup>
import { computed, useId, useSlots } from "vue";

import type { IconName } from "../utils/icons";

import Icon from "./icon.vue";

type Kind = "edit" | "read" | "run" | "search" | "think" | "tool" | "web";
type Status = "error" | "ok" | "running" | "stopped";

const TOOLS: Record<Kind, [IconName, string]> = {
  edit: ["pencil", "Edit"],
  read: ["file", "Read"],
  run: ["terminal", "Run"],
  search: ["search", "Search"],
  think: ["spark", "Think"],
  tool: ["wrench", "Tool"],
  web: ["globe", "Web"],
};
const STATUS: Record<Status, string> = { error: "Failed", ok: "Done", running: "Running", stopped: "Stopped" };
const MARKS: Record<Exclude<Status, "running">, IconName> = { error: "x", ok: "check", stopped: "minus" };

const {
  additions,
  deletions,
  duration,
  id: given,
  kind = "run",
  label,
  status = "ok",
  target,
} = defineProps<{
  additions?: number;
  deletions?: number;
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
const slots = useSlots();
const toggle = (): void => {
  if (slots.default) open.value = !open.value;
};
</script>

<template>
  <div :class="`ink-tool--${status}`" class="ink-tool">
    <div class="ink-tool__row">
      <component
        :is="$slots.default ? 'button' : 'div'"
        :aria-controls="$slots.default ? id : undefined"
        :aria-describedby="$slots.default ? `${id}-status` : undefined"
        :aria-expanded="$slots.default ? open : undefined"
        :type="$slots.default ? 'button' : undefined"
        class="ink-tool__head"
        @click="toggle"
      >
        <Icon :name="tool[0]" />
        <span class="ink-tool__label">{{ label ?? tool[1] }}</span>
        <span class="ink-tool__target">{{ target }}</span>
        <span v-if="additions || deletions" class="ink-tool__stats">
          <span v-if="additions" class="ink-diff__add">+{{ additions }}</span>
          <span v-if="deletions" class="ink-diff__del">-{{ deletions }}</span>
        </span>
      </component>
      <span v-if="$slots.actions" class="ink-tool__actions"><slot name="actions" /></span>
      <span class="ink-tool__end" @click="toggle">
        <span class="ink-tool__status">
          <span v-if="status === 'running'" aria-hidden="true" class="ink-tool__dot ink-live">
            <span class="ink-live__ring" />
          </span>
          <Icon v-else :name="MARKS[status]" :size="12" />
          <span :id="`${id}-status`" class="ink-sr">{{ STATUS[status] }}</span>
        </span>
        <span v-if="duration" class="ink-tool__time">{{ duration }}</span>
        <span class="ink-tool__chev">
          <Icon v-if="$slots.default" :name="open ? 'chevronDown' : 'chevronRight'" :size="12" />
        </span>
      </span>
    </div>
    <div v-if="$slots.default && open" :id="id" class="ink-tool__body"><slot /></div>
  </div>
</template>
