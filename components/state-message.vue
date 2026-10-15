<script lang="ts" setup>
type Kind = "empty" | "loading" | "error";
type Align = "start" | "center";

const { kind = "empty", align = "start" } = defineProps<{ kind?: Kind; align?: Align }>();
</script>

<template>
  <div
    class="state-message"
    :data-kind="kind"
    :data-align="align"
    :role="kind === 'error' ? 'alert' : 'status'"
    :aria-busy="kind === 'loading'"
  >
    <p class="state-line"><slot /></p>
    <slot name="action" />
  </div>
</template>

<style scoped>
.state-message {
  @apply typo-body flex flex-col items-start gap-2;

  &[data-align="center"] {
    @apply h-full items-center justify-center text-center;
  }
  &[data-kind="empty"] {
    @apply text-muted;
  }
  /* Waits a beat before fading in, so a read that lands quickly never flashes its loading line. */
  &[data-kind="loading"] {
    @apply text-subtle transition-opacity delay-(--duration-fast) duration-(--duration-fast) ease-out motion-reduce:transition-none starting:opacity-0;
  }
  &[data-kind="loading"] .state-line {
    @apply shimmer;
  }
  &[data-kind="error"] {
    @apply text-error;
  }
}

.state-line {
  @apply m-0;
}
</style>
