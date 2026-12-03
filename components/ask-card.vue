<script lang="ts" setup>
import Badge from "./badge.vue";
import Button from "./button.vue";

const {
  action,
  danger = false,
  dismiss = "Not now",
  kbd = "↵",
  kicker = "Needs you",
  reason,
  risk,
  runs,
  title,
} = defineProps<{
  action: string;
  danger?: boolean;
  dismiss?: string;
  kbd?: string;
  kicker?: string;
  reason?: string;
  risk?: string;
  runs?: string;
  title: string;
}>();

const emit = defineEmits<{ action: []; dismiss: [] }>();
</script>

<template>
  <section :aria-label="kicker" class="ink-ask">
    <div class="ink-ask__kicker">
      {{ kicker }}
      <Badge v-if="risk">{{ risk }}</Badge>
    </div>
    <h3 class="ink-ask__title">{{ title }}</h3>
    <p v-if="reason" class="ink-ask__reason">{{ reason }}</p>
    <div v-if="$slots.default" class="ink-ask__visual"><slot /></div>
    <div class="ink-ask__actions">
      <Button :kbd="kbd" :variant="danger ? 'danger' : 'primary'" @click="emit('action')">{{ action }}</Button>
      <Button v-if="dismiss" variant="ghost" @click="emit('dismiss')">{{ dismiss }}</Button>
      <span v-if="runs" class="ink-ask__runs">
        <span>Runs</span>
        <code class="ink-ask__code">{{ runs }}</code>
      </span>
    </div>
  </section>
</template>
