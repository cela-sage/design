<script lang="ts" setup>
import { useTemplateRef } from "vue";

import type { Agent } from "../utils/agent";

import TraceRow from "./trace-row.vue";

const { agent, href, lead, replies, summary, time } = defineProps<{
  agent?: Agent;
  href?: string;
  lead?: string;
  replies?: string;
  summary: string;
  time?: string;
}>();

const emit = defineEmits<{ open: [] }>();

const open = defineModel<boolean>("open", { default: false });
const details = useTemplateRef<HTMLDetailsElement>("details");
</script>

<template>
  <details v-if="$slots.default" ref="details" :open="open" class="ink-trace" @toggle="open = !!details?.open">
    <summary class="ink-trace__row">
      <TraceRow :agent="agent" :lead="lead" :replies="replies" :summary="summary" :time="time" />
    </summary>
    <div class="ink-trace__body"><slot /></div>
  </details>
  <component
    :is="href ? 'a' : 'button'"
    v-else
    :href="href"
    :type="href ? undefined : 'button'"
    class="ink-trace ink-trace__row"
    @click="href ? undefined : emit('open')"
  >
    <TraceRow :agent="agent" :lead="lead" :replies="replies" :summary="summary" :time="time" />
  </component>
</template>
