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
