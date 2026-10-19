<script lang="ts" setup>
import { onMounted, ref, useTemplateRef } from "vue";
import { Feel } from "../utils/feel";
// `neutral` is the default because most toasts acknowledge that a request left
// the app; the outcome lands turns later, and a status colour would assert it now.
const { variant = "neutral" } = defineProps<{
  variant?: "neutral" | "success" | "warning" | "destructive";
}>();

// Drive enter via v-show so CSS transitions retarget mid-flight if toasts
// stack rapidly — keyframes would restart from zero.
const visible = ref(false);
onMounted(() => requestAnimationFrame(() => (visible.value = true)));

// After the toast arrives, so the outcome reads as its own beat.
const dot = useTemplateRef<HTMLElement>("dot");
function land(): void {
  if (!dot.value) return;
  if (variant === "success") void Feel.pop(dot.value);
  if (variant === "destructive") void Feel.shake(dot.value);
}
</script>

<template>
  <Transition name="ui-toast" @after-enter="land">
    <div
      v-show="visible"
      :data-variant="variant"
      class="toast typo-body-medium inline-flex items-center gap-2.5 rounded-xl px-4 py-3"
    >
      <div ref="dot" class="toast-dot size-2 shrink-0 rounded-full" />
      <span class="toast-text">
        <slot />
      </span>
    </div>
  </Transition>
</template>

<style scoped>
/* A pill on ink, not a tinted card: it acknowledges a request rather than
   reporting a status, so it carries no status dot to colour. */
.toast[data-variant="neutral"] {
  @apply bg-fg text-canvas rounded-full px-3.5 py-2 shadow-lg;

  .toast-dot {
    @apply hidden;
  }
}

.toast[data-variant="success"] {
  @apply bg-success-soft;

  .toast-dot {
    @apply bg-success;
  }
  .toast-text {
    @apply text-success;
  }
}

.toast[data-variant="warning"] {
  @apply bg-warning-soft;

  .toast-dot {
    @apply bg-warning;
  }
  .toast-text {
    @apply text-warning;
  }
}

.toast[data-variant="destructive"] {
  @apply bg-error-soft;

  .toast-dot {
    @apply bg-error;
  }
  .toast-text {
    @apply text-error;
  }
}

/*
  Enter/exit from the bottom edge — spatial consistency across stacked toasts.
  CSS transitions (not keyframes) so rapid retrigger retargets mid-flight.
  A toast's weight: it leaves at 0.7 of its enter, like every overlay.
*/
.ui-toast-enter-active {
  transition-property: transform, opacity;
  transition-duration: var(--duration-moderate);
  transition-timing-function: var(--ease-out);
}

.ui-toast-leave-active {
  transition-property: transform, opacity;
  transition-duration: calc(var(--duration-moderate) * 0.7);
  transition-timing-function: var(--ease-out);
}

.ui-toast-enter-from,
.ui-toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
