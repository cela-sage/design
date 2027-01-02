<script lang="ts" setup>
import { Agent } from "../utils/agent";
import type { IconName } from "../utils/icons";

import AgentAvatar from "./agent-avatar.vue";
import FileIcon from "./file-icon.vue";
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
  asleep = false,
  file,
  gone = false,
  href,
  kind = "ticket",
  removable = false,
  removeLabel = "Remove",
} = defineProps<{
  agent?: Agent;
  /** The agent it names isn't running, so its face shuts its eyes. */
  asleep?: boolean;
  /** The name or the path of the file it names, for that file's own icon. */
  file?: string;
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
        :asleep="asleep || gone"
        :size="14"
        state="idle"
      />
      <FileIcon v-else-if="kind === 'file' && file" :name="file" :size="14" />
      <Icon v-else-if="kind !== 'agent'" :name="MARK[kind]" :size="14" />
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

<style scoped>
.ink-tag {
  appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 2px 8px 2px 6px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--ink-fill, var(--surface-raised));
  color: var(--ink);
  font: inherit;
  line-height: 1.15;
  white-space: nowrap;
  vertical-align: baseline;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-tag:hover {
  background: var(--line);
}
.ink-tag--gone {
  color: var(--ink-secondary);
}
.ink-tag__name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ink-tag__body {
  display: contents;
}
.ink-tag--removable {
  align-items: center;
  padding-right: 4px;
  cursor: default;
}
.ink-tag--removable .ink-tag__body {
  appearance: none;
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}
.ink-tag--removable:hover {
  background: var(--ink-fill, var(--surface-raised));
}
.ink-tag__remove {
  appearance: none;
  flex: none;
  align-self: center;
  display: inline-grid;
  place-items: center;
  width: 14px;
  height: 14px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--ink-tertiary);
  cursor: pointer;
  transition:
    background-color var(--duration-quick) var(--ease-out),
    color var(--duration-quick) var(--ease-out);
}
.ink-tag__remove:hover {
  background: var(--line);
  color: var(--ink);
}
.ink-tag :deep(.ink-icon) {
  flex: none;
  align-self: center;
  color: var(--ink-tertiary);
}
.ink-tag :deep(:is(ink-avatar, .ink-file-icon)) {
  flex: none;
  align-self: center;
}
</style>
