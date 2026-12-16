<script lang="ts" setup>
import { onBeforeUnmount, ref, watchEffect } from "vue";

import Icon from "./icon.vue";

const {
  actionLabel,
  dismissible = false,
  duration = 0,
} = defineProps<{
  actionLabel?: string;
  dismissible?: boolean;
  duration?: number;
}>();

const emit = defineEmits<{ action: []; close: [] }>();

const held = ref(false);
const run = ref(0);
let timer: ReturnType<typeof setTimeout> | undefined;

watchEffect(() => {
  clearTimeout(timer);
  // Reading `run` restarts the clock each time the pointer leaves.
  if (duration > 0 && !held.value && run.value >= 0) timer = setTimeout(() => emit("close"), duration);
});
onBeforeUnmount(() => clearTimeout(timer));

const release = (): void => {
  held.value = false;
  run.value += 1;
};
</script>

<template>
  <div
    aria-live="polite"
    class="ink-toast"
    role="status"
    @blur.capture="release"
    @focus.capture="held = true"
    @mouseenter="held = true"
    @mouseleave="release"
  >
    <span class="ink-toast__text"><slot /></span>
    <button v-if="actionLabel" class="ink-toast__action" type="button" @click="emit('action')">
      {{ actionLabel }}
    </button>
    <button v-if="dismissible" aria-label="Dismiss" class="ink-toast__close" type="button" @click="emit('close')">
      <Icon name="x" />
    </button>
    <span
      v-if="duration > 0 && !held"
      :key="run"
      :style="{ animationDuration: `${duration}ms` }"
      aria-hidden="true"
      class="ink-toast__timer"
    />
  </div>
</template>

<style scoped>
.ink-toast {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  max-width: min(440px, 100%);
  box-sizing: border-box;
  overflow: hidden;
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-4);
  background: var(--surface-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-float);
}
.ink-toast__text {
  flex: 1;
  min-width: 0;
  margin-right: var(--space-2);
}
.ink-toast__action {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: var(--control-sm);
  padding: 0 var(--space-3);
  border: 0;
  border-radius: var(--radius-full);
  background: var(--line);
  color: var(--ink);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}
.ink-toast__close {
  appearance: none;
  flex: none;
  display: grid;
  place-items: center;
  width: var(--control-sm);
  height: var(--control-sm);
  padding: 0;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--ink-tertiary);
  cursor: pointer;
}
.ink-toast__action:hover,
.ink-toast__close:hover {
  background: var(--line);
  color: var(--ink);
}
.ink-toast__timer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--ink-tertiary);
  transform-origin: left center;
  animation: ink-drain linear forwards;
}
@keyframes ink-drain {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .ink-toast__timer {
    display: none;
  }
}
</style>
