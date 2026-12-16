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
  removable = false,
  removeLabel = "Remove",
} = defineProps<{
  agent?: Agent;
  gone?: boolean;
  href?: string;
  kind?: Kind;
  /** It names a pick that can be taken back: a press still opens it, and its remove takes it off. */
  removable?: boolean;
  removeLabel?: string;
}>();
const emit = defineEmits<{ remove: [] }>();
</script>

<!-- A removable tag is a pill holding two presses, the tag that opens what it names and its remove, since a button cannot hold another. -->
<template>
  <component
    :is="removable ? 'span' : href ? 'a' : 'button'"
    :class="[`ink-tag--${kind}`, { 'ink-tag--gone': gone, 'ink-tag--removable': removable }]"
    :href="removable ? undefined : href"
    :type="removable || href ? undefined : 'button'"
    class="ink-tag"
  >
    <component
      :is="removable ? (href ? 'a' : 'button') : 'span'"
      :href="removable ? href : undefined"
      :type="removable && !href ? 'button' : undefined"
      class="ink-tag__body"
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
    <button
      v-if="removable"
      :aria-label="removeLabel"
      class="ink-tag__remove"
      type="button"
      @click.stop="emit('remove')"
    >
      <Icon name="x" :size="10" />
    </button>
  </component>
</template>
