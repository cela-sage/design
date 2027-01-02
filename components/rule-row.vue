<script lang="ts" setup>
import { computed, ref, useTemplateRef } from "vue";

import { Agent } from "../utils/agent";
import type { RuleLine, RuleTaker } from "../utils/rules";

import AgentAvatar from "./agent-avatar.vue";
import Icon from "./icon.vue";
import MenuItem from "./menu-item.vue";
import MenuList from "./menu-list.vue";
import Popover from "./popover.vue";
import Tooltip from "./tooltip.vue";

const {
  add = "Add one",
  label,
  line,
  proposed = false,
  readonly = false,
  takers,
} = defineProps<{
  add?: string;
  label: string;
  /** Without one it is the line that adds the next. */
  line?: RuleLine;
  proposed?: boolean;
  readonly?: boolean;
  takers?: RuleTaker[];
}>();

const emit = defineEmits<{ pick: [taker: string]; remove: []; write: [text: string] }>();

const isPicking = ref(false);
const isWriting = ref(false);
const field = useTemplateRef<HTMLTextAreaElement>("field");
const button = useTemplateRef<HTMLButtonElement>("button");
const taker = computed(() => takers?.find(({ id }) => id === line?.taker));
const isEmpty = computed(() => !line?.text.trim());

const write = ({ target }: Event): void => {
  if (target instanceof HTMLTextAreaElement) emit("write", target.value);
};

const pick = (id: string): void => {
  emit("pick", id);
  isPicking.value = false;
  button.value?.focus();
};
</script>

<template>
  <div
    :data-adding="!line"
    :data-proposed="proposed"
    :data-readonly="readonly"
    :role="proposed ? 'status' : undefined"
    class="ink-rule"
    @click.self="field?.focus()"
  >
    <span class="ink-rule__mark"><Icon v-if="!line" :size="14" name="plus" /></span>
    <Tooltip
      :label="line?.note ?? ''"
      :open="isWriting || !line?.note ? false : undefined"
      align="start"
      class="ink-rule__field"
    >
      <textarea
        ref="field"
        :aria-description="line?.note"
        :aria-label="label"
        :placeholder="line ? 'Write it here' : add"
        :readonly="readonly"
        :value="line?.text ?? ''"
        class="ink-rule__text"
        rows="1"
        @blur="isWriting = false"
        @focus="isWriting = true"
        @input="write"
      />
    </Tooltip>
    <template v-if="takers && !isEmpty">
      <span v-if="readonly && taker" class="ink-rule__taker">
        <AgentAvatar v-bind="Agent.face(taker.agent)" :size="18" />
        {{ taker.agent.name }}
      </span>
      <Popover v-else-if="!readonly" v-model:open="isPicking" align="end">
        <template #trigger>
          <button
            ref="button"
            :aria-expanded="isPicking"
            :aria-label="taker ? `${taker.agent.name} takes it` : 'Choose who takes it'"
            aria-haspopup="menu"
            class="ink-rule__taker"
            type="button"
          >
            <AgentAvatar v-if="taker" v-bind="Agent.face(taker.agent)" :size="18" />
            {{ taker?.agent.name ?? "Who?" }}
            <Icon :size="12" name="chevronDown" />
          </button>
        </template>
        <MenuList label="Who takes it">
          <MenuItem v-for="one in takers" :key="one.id" :checked="one.id === line?.taker" radio @click="pick(one.id)">
            <template #lead><AgentAvatar v-bind="Agent.face(one.agent)" :size="20" /></template>
            {{ one.agent.name }}
            <template v-if="one.detail" #end>
              <span class="ink-rule__detail">{{ one.detail }}</span>
            </template>
          </MenuItem>
        </MenuList>
      </Popover>
    </template>
    <button
      v-if="line && !readonly"
      aria-label="Remove this line"
      class="ink-rule__remove"
      tabindex="-1"
      type="button"
      @click="emit('remove')"
      @mousedown.prevent
    >
      <Icon :size="14" name="x" />
    </button>
  </div>
</template>

<style scoped>
.ink-rule {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  padding: 0 var(--space-1) 0 var(--space-2);
  border-radius: var(--radius-lg);
  color: var(--ink);
  cursor: text;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-rule:is(:hover, :focus-within):not([data-readonly="true"]) {
  background: var(--line);
}
.ink-rule[data-readonly="true"] {
  cursor: default;
}
.ink-rule[data-adding="true"] {
  order: 1;
}
.ink-rule[data-proposed="true"] {
  background: var(--diff-add-bg);
  animation: ink-rule-in var(--duration-arrive) var(--ease-out) backwards;
}
.ink-rule__mark {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--space-4);
  height: var(--control-md);
  color: var(--ink-tertiary);
  pointer-events: none;
}
.ink-rule[data-adding="false"] > .ink-rule__mark::before {
  width: 5px;
  height: 5px;
  border-radius: var(--radius-full);
  background: currentColor;
  content: "";
}
.ink-rule:has(.ink-rule__text:focus):not([data-readonly="true"]) > .ink-rule__mark {
  color: var(--ink-agent, var(--ink));
}
.ink-rule__field {
  flex: 1;
  min-width: 0;
}
.ink-rule__text {
  display: block;
  flex: 1;
  field-sizing: content;
  min-width: 0;
  margin: 0;
  padding: var(--space-1) 0;
  overflow: hidden;
  border: 0;
  outline: none;
  background: transparent;
  color: inherit;
  caret-color: var(--ink-agent, var(--ink));
  font: inherit;
  font-size: 16px;
  line-height: 24px;
  resize: none;
  cursor: inherit;
}
.ink-rule__text::placeholder {
  color: var(--ink-tertiary);
}
.ink-rule__taker,
.ink-rule__remove {
  display: inline-flex;
  flex: none;
  align-items: center;
  height: var(--control-sm);
  margin: 2px 0;
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--ink-secondary);
  font: inherit;
  font-size: 14px;
  cursor: inherit;
}
.ink-rule__taker {
  gap: 6px;
  padding: 0 6px;
  white-space: nowrap;
}
.ink-rule__remove {
  justify-content: center;
  width: var(--control-sm);
  padding: 0;
  opacity: 0;
}
.ink-rule:is(:hover, :focus-within) > .ink-rule__remove {
  opacity: 1;
}
button:is(.ink-rule__taker, .ink-rule__remove) {
  cursor: pointer;
  transition:
    background-color var(--duration-quick) var(--ease-out),
    color var(--duration-quick) var(--ease-out);
}
button:is(.ink-rule__taker, .ink-rule__remove):is(:hover, [aria-expanded="true"]) {
  background: var(--ink-fill, var(--surface));
  color: var(--ink);
}
.ink-rule__detail {
  margin-left: var(--space-3);
  color: var(--ink-tertiary);
}
@keyframes ink-rule-in {
  from {
    opacity: 0;
  }
}
</style>
