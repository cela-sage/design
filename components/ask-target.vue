<script lang="ts" setup>
import { computed, ref, useTemplateRef, watch } from "vue";

import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Icon from "./icon.vue";
import MenuField from "./menu-field.vue";
import MenuHead from "./menu-head.vue";
import MenuItem from "./menu-item.vue";
import MenuLabel from "./menu-label.vue";
import MenuList from "./menu-list.vue";
import Popover from "./popover.vue";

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

const open = ref(false);
const query = ref("");
const trigger = useTemplateRef<HTMLButtonElement>("trigger");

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
const first = computed(() => (query.value.trim() ? shown.value[0]?.targets[0] : undefined));

const choose = (place: AskTarget): void => {
  open.value = false;
  trigger.value?.focus();
  emit("pick", place.id);
};

watch(open, () => (query.value = ""));
</script>

<template>
  <div class="ink-ask__target">
    <span v-if="to">{{ to }}</span>
    <Popover v-if="groups" v-model:open="open">
      <template #trigger>
        <button
          ref="trigger"
          :aria-expanded="open"
          :data-empty="!target"
          :disabled="disabled"
          aria-haspopup="menu"
          class="ink-ask__to"
          type="button"
          @keydown.down.prevent="open = true"
        >
          <AgentAvatar v-if="target?.agent" v-bind="Agent.face(target.agent)" :animated="false" :size="16" />
          <Icon v-else-if="target" :size="12" name="hash" />
          <span>{{ target ? name(target) : pick }}</span>
          <Icon :size="12" name="chevronDown" />
        </button>
      </template>
      <MenuList :label="find" class="ink-ask__places">
        <MenuHead>
          <MenuField v-model="query" :label="find" :placeholder="find" @enter="first && choose(first)" />
        </MenuHead>
        <template v-for="group in shown" :key="group.label">
          <MenuLabel>{{ group.label }}</MenuLabel>
          <MenuItem
            v-for="place in group.targets"
            :key="place.id"
            :checked="place.id === target?.id"
            :current="place.id === first?.id"
            radio
            @click="choose(place)"
          >
            <template #lead>
              <AgentAvatar v-if="place.agent" v-bind="Agent.face(place.agent)" :animated="false" :size="16" />
              <Icon v-else name="hash" />
            </template>
            {{ place.label }}
            <template v-if="place.note" #end>
              <span class="ink-ask__note">{{ place.note }}</span>
            </template>
          </MenuItem>
        </template>
      </MenuList>
    </Popover>
    <span v-else-if="target" class="ink-ask__fixed">
      <AgentAvatar v-if="target.agent" v-bind="Agent.face(target.agent)" :animated="false" :size="16" />
      <span>{{ name(target) }}</span>
    </span>
  </div>
</template>
