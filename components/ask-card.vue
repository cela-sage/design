<script lang="ts" setup>
import { computed } from "vue";

import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import AskTargetRow, { type AskTarget, type AskTargetGroup } from "./ask-target.vue";
import Badge from "./badge.vue";
import Button from "./button.vue";
import ErrorLine from "./error-line.vue";
import Icon from "./icon.vue";

export interface AskRow {
  action: string;
  badge?: string;
  detail?: string;
  id: string;
  pressing?: boolean;
  returned?: string;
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
  pressed = "action",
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
  pressed?: "action" | "dismiss";
  reason?: string;
  replaced?: string;
  retry?: string;
  risk?: string;
  rows?: AskRow[];
  runs?: string;
  sent?: string;
  state?: "asked" | "failed" | "pressing" | "replaced" | "returned" | "sent";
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
const closed = computed(() => state === "replaced" || state === "returned");
const settled = (row: AskRow): boolean => !!(row.sent || row.returned);
const isReady = (row: AskRow): boolean => !settled(row) && (!targets || !!row.target);
const left = computed(() => rows?.filter(isReady).length ?? 0);
const shown = computed(() => (closed.value ? rows?.filter(settled) : rows) ?? []);
const held = computed(() => (state === "pressing" ? pressed : undefined));
const locked = computed(() => !!held.value || !!rows?.some((row) => row.pressing));
const retrying = computed(() => state === "failed" || (state === "pressing" && !!error));
const press = computed(() => {
  if (retrying.value) return retry;
  return rows ? `${action} ${left.value}` : action;
});
</script>

<template>
  <section v-if="state === 'sent'" :aria-label="heading" class="ink-ask ink-ask--sent">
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
  <section v-else :aria-label="heading" :class="['ink-ask', closed && `ink-ask--sent ink-ask--${state}`]">
    <div v-if="closed" :class="['ink-ask__done', state === 'returned' && 'ink-ask__returned']">
      <Icon v-if="state === 'returned'" :size="14" name="x" />
      <span class="ink-ask__said">{{ state === "returned" ? error : replaced }}</span>
      <span v-if="when" class="ink-ask__when">{{ when }}</span>
    </div>
    <template v-else>
      <div class="ink-ask__kicker">
        <AgentAvatar v-if="agent" v-bind="Agent.face(agent)" :size="16" />
        {{ heading }}
        <Badge v-if="risk">{{ risk }}</Badge>
      </div>
      <h3 class="ink-ask__title">{{ title }}</h3>
      <p v-if="reason" class="ink-ask__reason">{{ reason }}</p>
      <AskTargetRow
        v-if="target && !rows"
        :disabled="locked"
        :groups="targets"
        :target="target"
        @pick="emit('target', $event)"
      />
      <div v-if="$slots.default" class="ink-ask__visual"><slot /></div>
    </template>
    <div v-if="shown.length" class="ink-ask__rows">
      <div v-for="row in shown" :key="row.id" class="ink-ask__row">
        <span class="ink-ask__line">
          <span class="ink-ask__head">
            <Badge v-if="row.badge">{{ row.badge }}</Badge>
            <span class="ink-ask__name">{{ row.title }}</span>
          </span>
          <span v-if="row.detail" class="ink-ask__detail">{{ row.detail }}</span>
          <AskTargetRow
            v-if="targets && !settled(row)"
            :disabled="locked"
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
        <span v-else-if="row.returned" class="ink-ask__done ink-ask__returned">
          <Icon :size="14" name="x" />
          <span>{{ row.returned }}</span>
        </span>
        <Button
          v-else
          :aria-busy="row.pressing"
          :aria-disabled="row.pressing"
          :disabled="!isReady(row) || (locked && !row.pressing)"
          size="sm"
          @click="!locked && emit('row', row.id)"
        >
          {{ row.action }}
        </Button>
      </div>
    </div>
    <template v-if="!closed">
      <ErrorLine v-if="retrying && error" :text="error" />
      <div v-if="earlier" class="ink-ask__done ink-ask__earlier">
        <Icon :size="14" name="check" />
        <span class="ink-ask__said">{{ earlierLabel }}</span>
        <span class="ink-ask__when">{{ earlier }}</span>
      </div>
      <div class="ink-ask__actions">
        <Button
          :aria-busy="held === 'action'"
          :aria-disabled="held === 'action'"
          :disabled="(!!rows && !left) || (locked && held !== 'action')"
          :kbd="kbd"
          :variant="danger ? 'danger' : 'primary'"
          @click="!locked && emit('action')"
        >
          {{ press }}
        </Button>
        <Button
          v-if="dismiss"
          :aria-busy="held === 'dismiss'"
          :aria-disabled="held === 'dismiss'"
          :disabled="locked && held !== 'dismiss'"
          variant="ghost"
          @click="!locked && emit('dismiss')"
        >
          {{ dismiss }}
        </Button>
        <span v-if="runs" class="ink-ask__runs">
          <span>Runs</span>
          <code class="ink-ask__code">{{ runs }}</code>
        </span>
      </div>
    </template>
  </section>
</template>
