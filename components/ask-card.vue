<script lang="ts" setup>
import { computed } from "vue";

import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import AskTargetRow, { type AskTarget, type AskTargetGroup } from "./ask-target.vue";
import Badge from "./badge.vue";
import Button from "./button.vue";
import Icon from "./icon.vue";

export interface AskRow {
  action: string;
  badge?: string;
  detail?: string;
  id: string;
  sent?: string;
  target?: AskTarget;
  title: string;
}

const {
  action,
  agent,
  danger = false,
  dismiss = "Not now",
  earlier,
  earlierLabel = "An earlier version was sent",
  error,
  href,
  kbd = "↵",
  kicker,
  open,
  reason,
  replaced = "Replaced by the card below",
  retry = "Try again",
  risk,
  rows,
  runs,
  sent,
  state = "asked",
  target,
  targets,
  title,
  when,
} = defineProps<{
  action: string;
  agent?: Agent;
  danger?: boolean;
  dismiss?: string;
  earlier?: string;
  earlierLabel?: string;
  error?: string;
  href?: string;
  kbd?: string;
  kicker?: string;
  open?: string;
  reason?: string;
  replaced?: string;
  retry?: string;
  risk?: string;
  rows?: AskRow[];
  runs?: string;
  sent?: string;
  state?: "asked" | "failed" | "replaced" | "sent";
  target?: AskTarget;
  targets?: AskTargetGroup[];
  title: string;
  when?: string;
}>();

const emit = defineEmits<{
  action: [];
  dismiss: [];
  open: [];
  row: [id: string];
  rowTarget: [row: string, target: string];
  target: [id: string];
}>();

const heading = computed(() => kicker ?? (agent ? `${agent.name} asks` : "Needs you"));
const isReady = (row: AskRow): boolean => !row.sent && (!targets || !!row.target);
const left = computed(() => rows?.filter(isReady).length ?? 0);
const pressed = computed(() => rows?.filter((row) => row.sent) ?? []);
const press = computed(() => {
  if (state === "failed") return retry;
  return rows ? `${action} ${left.value}` : action;
});
</script>

<template>
  <section v-if="state === 'replaced'" :aria-label="heading" class="ink-ask ink-ask--sent ink-ask--replaced">
    <div class="ink-ask__done">
      <span class="ink-ask__said">{{ replaced }}</span>
      <span v-if="when" class="ink-ask__when">{{ when }}</span>
    </div>
    <div v-if="pressed.length" class="ink-ask__rows">
      <div v-for="row in pressed" :key="row.id" class="ink-ask__row">
        <span class="ink-ask__line">
          <span class="ink-ask__head">
            <Badge v-if="row.badge">{{ row.badge }}</Badge>
            <span class="ink-ask__name">{{ row.title }}</span>
          </span>
          <span v-if="row.detail" class="ink-ask__detail">{{ row.detail }}</span>
        </span>
        <span class="ink-ask__done">
          <Icon :size="14" name="check" />
          <span>{{ row.sent }}</span>
        </span>
      </div>
    </div>
  </section>
  <section v-else-if="state === 'sent'" :aria-label="heading" class="ink-ask ink-ask--sent">
    <div class="ink-ask__done">
      <Icon :size="14" name="check" />
      <span class="ink-ask__said">
        <slot name="sent">{{ sent }}</slot>
      </span>
      <span v-if="when" class="ink-ask__when">{{ when }}</span>
      <component
        :is="href ? 'a' : 'button'"
        v-if="open"
        :href="href"
        :type="href ? undefined : 'button'"
        class="ink-ask__open"
        @click="emit('open')"
      >
        {{ open }}
      </component>
    </div>
  </section>
  <section v-else :aria-label="heading" class="ink-ask">
    <div class="ink-ask__kicker">
      <AgentAvatar v-if="agent" v-bind="Agent.face(agent)" :size="16" />
      {{ heading }}
      <Badge v-if="risk">{{ risk }}</Badge>
    </div>
    <h3 class="ink-ask__title">{{ title }}</h3>
    <p v-if="reason" class="ink-ask__reason">{{ reason }}</p>
    <AskTargetRow v-if="target && !rows" :groups="targets" :target="target" @pick="emit('target', $event)" />
    <div v-if="$slots.default" class="ink-ask__visual"><slot /></div>
    <div v-if="rows" class="ink-ask__rows">
      <div v-for="row in rows" :key="row.id" class="ink-ask__row">
        <span class="ink-ask__line">
          <span class="ink-ask__head">
            <Badge v-if="row.badge">{{ row.badge }}</Badge>
            <span class="ink-ask__name">{{ row.title }}</span>
          </span>
          <span v-if="row.detail" class="ink-ask__detail">{{ row.detail }}</span>
          <AskTargetRow
            v-if="targets && !row.sent"
            :groups="targets"
            :target="row.target"
            to=""
            @pick="emit('rowTarget', row.id, $event)"
          />
        </span>
        <span v-if="row.sent" class="ink-ask__done">
          <Icon :size="14" name="check" />
          <span>{{ row.sent }}</span>
        </span>
        <Button v-else :disabled="!isReady(row)" size="sm" @click="emit('row', row.id)">{{ row.action }}</Button>
      </div>
    </div>
    <div v-if="state === 'failed' && error" class="ink-ask__error" role="alert">
      <Icon :size="14" name="x" />
      <span>{{ error }}</span>
    </div>
    <div v-if="earlier" class="ink-ask__done ink-ask__earlier">
      <Icon :size="14" name="check" />
      <span class="ink-ask__said">{{ earlierLabel }}</span>
      <span class="ink-ask__when">{{ earlier }}</span>
    </div>
    <div class="ink-ask__actions">
      <Button :disabled="!!rows && !left" :kbd="kbd" :variant="danger ? 'danger' : 'primary'" @click="emit('action')">
        {{ press }}
      </Button>
      <Button v-if="dismiss" variant="ghost" @click="emit('dismiss')">{{ dismiss }}</Button>
      <span v-if="runs" class="ink-ask__runs">
        <span>Runs</span>
        <code class="ink-ask__code">{{ runs }}</code>
      </span>
    </div>
  </section>
</template>
