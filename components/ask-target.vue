<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, ref, useId, useTemplateRef, watch } from "vue";

import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Icon from "./icon.vue";

export interface AskTarget {
  agent?: Agent;
  id: string;
  label: string;
  note?: string;
}

export interface AskTargetGroup {
  label: string;
  targets: AskTarget[];
}

const {
  disabled = false,
  find = "Find an agent, team or domain",
  groups,
  pick = "Pick a place",
  target,
  to = "To",
} = defineProps<{
  disabled?: boolean;
  find?: string;
  groups?: AskTargetGroup[];
  pick?: string;
  target?: AskTarget;
  to?: string;
}>();

const emit = defineEmits<{ pick: [id: string] }>();

const id = useId();
const open = ref(false);
const query = ref("");
const at = ref(0);
const root = useTemplateRef<HTMLDivElement>("root");
const trigger = useTemplateRef<HTMLButtonElement>("trigger");
const search = useTemplateRef<HTMLInputElement>("search");

const name = (place: AskTarget): string => (place.note ? `${place.label}, ${place.note}` : place.label);

const shown = computed(() => {
  const words = query.value.trim().toLowerCase();
  return (groups ?? [])
    .map((group) => ({
      ...group,
      targets: group.targets.filter((place) => name(place).toLowerCase().includes(words)),
    }))
    .filter((group) => group.targets.length > 0);
});
const flat = computed(() => shown.value.flatMap((group) => group.targets));

const close = (refocus: boolean): void => {
  open.value = false;
  query.value = "";
  if (refocus) trigger.value?.focus();
};

const choose = (place: AskTarget): void => {
  close(true);
  emit("pick", place.id);
};

const away = (event: PointerEvent): void => {
  if (root.value && !event.composedPath().includes(root.value)) close(false);
};

watch(open, async (isOpen) => {
  if (!isOpen) return document.removeEventListener("pointerdown", away);
  document.addEventListener("pointerdown", away);
  at.value = Math.max(
    0,
    flat.value.findIndex((place) => place.id === target?.id),
  );
  await nextTick();
  search.value?.focus();
});
watch(query, () => (at.value = 0));
onBeforeUnmount(() => document.removeEventListener("pointerdown", away));

const KEYS: Record<string, () => void> = {
  ArrowDown: () => (at.value = (at.value + 1) % Math.max(flat.value.length, 1)),
  ArrowUp: () => (at.value = (at.value - 1 + flat.value.length) % Math.max(flat.value.length, 1)),
  Enter: () => {
    const place = flat.value[at.value];
    if (place) choose(place);
  },
  Escape: () => close(true),
};

const onKey = (event: KeyboardEvent): void => {
  const key = KEYS[event.key];
  if (!key) return;
  event.preventDefault();
  key();
};
</script>

<template>
  <div class="ink-ask__target">
    <span v-if="to">{{ to }}</span>
    <div v-if="groups" ref="root" class="ink-ask__place">
      <button
        ref="trigger"
        :aria-controls="open ? id : undefined"
        :aria-expanded="open"
        :data-empty="!target"
        :disabled="disabled"
        aria-haspopup="listbox"
        class="ink-ask__to"
        type="button"
        @click="open ? close(false) : (open = true)"
      >
        <AgentAvatar v-if="target?.agent" v-bind="Agent.face(target.agent)" :animated="false" :size="16" />
        <Icon v-else-if="target" :size="12" name="hash" />
        <span>{{ target ? name(target) : pick }}</span>
        <Icon :size="12" name="chevronDown" />
      </button>
      <div v-if="open" :id="id" :aria-label="find" class="ink-ask__pick" role="listbox" @keydown="onKey">
        <label class="ink-ask__find">
          <Icon :size="14" name="search" />
          <input ref="search" v-model="query" :aria-label="find" :placeholder="find" type="text" />
        </label>
        <template v-for="group in shown" :key="group.label">
          <div class="ink-ask__group">{{ group.label }}</div>
          <button
            v-for="place in group.targets"
            :key="place.id"
            :aria-selected="place.id === target?.id"
            :data-at="flat[at]?.id === place.id"
            class="ink-menu__item ink-ask__option"
            role="option"
            tabindex="-1"
            type="button"
            @click="choose(place)"
            @pointermove="at = flat.indexOf(place)"
          >
            <AgentAvatar v-if="place.agent" v-bind="Agent.face(place.agent)" :animated="false" :size="16" />
            <Icon v-else :size="14" name="hash" />
            <span class="ink-menu__label">{{ place.label }}</span>
            <span v-if="place.note" class="ink-ask__note">{{ place.note }}</span>
            <Icon v-if="place.id === target?.id" class="ink-ask__picked" name="check" :size="14" />
          </button>
        </template>
      </div>
    </div>
    <span v-else-if="target" class="ink-ask__fixed">
      <AgentAvatar v-if="target.agent" v-bind="Agent.face(target.agent)" :animated="false" :size="16" />
      <span>{{ name(target) }}</span>
    </span>
  </div>
</template>
