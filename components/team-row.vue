<script lang="ts" setup>
import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Icon from "./icon.vue";

const {
  current = false,
  lead,
  name,
  note,
} = defineProps<{
  current?: boolean;
  lead?: Agent;
  name: string;
  note?: string;
}>();

const emit = defineEmits<{
  note: [];
  open: [];
}>();
</script>

<template>
  <div class="ink-team">
    <button :aria-current="current ? 'true' : undefined" class="ink-team__row" type="button" @click="emit('open')">
      <span aria-hidden="true" class="ink-team__hash">#</span>
      <span class="ink-team__name">{{ name }}</span>
      <AgentAvatar v-if="lead" v-bind="Agent.face(lead)" :rank="lead.rank ?? 'lead'" :size="16" />
    </button>
    <button v-if="note" class="ink-team__note" type="button" @click="emit('note')">
      <span>{{ note }}</span>
      <Icon :size="14" name="chevronRight" />
    </button>
  </div>
</template>
