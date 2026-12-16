<script lang="ts" setup>
import { Agent } from "../utils/agent";
import type { IconName } from "../utils/icons";

import AgentAvatar from "./agent-avatar.vue";
import Icon from "./icon.vue";

type Kind = "agent" | "channel" | "commit" | "file" | "page" | "ticket";

const MARK: Record<Exclude<Kind, "agent">, IconName> = {
  channel: "hash",
  commit: "commit",
  file: "file",
  page: "layers",
  ticket: "ticket",
};

const {
  agent,
  gone = false,
  href,
  kind = "ticket",
} = defineProps<{
  agent?: Agent;
  gone?: boolean;
  href?: string;
  kind?: Kind;
}>();
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :class="[`ink-tag--${kind}`, { 'ink-tag--gone': gone }]"
    :href="href"
    :type="href ? undefined : 'button'"
    class="ink-tag"
  >
    <AgentAvatar
      v-if="kind === 'agent' && agent"
      v-bind="Agent.face(agent)"
      :animated="false"
      :asleep="gone"
      :size="14"
      state="idle"
    />
    <Icon v-else-if="kind !== 'agent'" :name="MARK[kind]" :size="12" />
    <span class="ink-tag__name"><slot /></span>
  </component>
</template>
