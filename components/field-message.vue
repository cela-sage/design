<script lang="ts" setup>
import { Check } from "@lucide/vue";
import { onMounted, useTemplateRef, watch } from "vue";
import { Feel } from "../utils/feel";
import Icon from "./icon.vue";

type Tone = "error" | "success";

const { tone = "error" } = defineProps<{ tone?: Tone }>();

const mark = useTemplateRef<HTMLElement>("mark");

// Errors shake the mark, never the field; re-key the component to shake it again on a repeat failure.
function land(): void {
  if (!mark.value) return;
  void (tone === "error" ? Feel.shake(mark.value) : Feel.pop(mark.value));
}

onMounted(land);
watch(() => tone, land, { flush: "post" });
</script>

<template>
  <div :data-tone="tone" :role="tone === 'error' ? 'alert' : 'status'" class="field-message">
    <span ref="mark" class="field-message-mark">
      <Icon v-if="tone === 'success'" :icon="Check" size="xs" />
      <template v-else>!</template>
    </span>
    <span><slot /></span>
  </div>
</template>

<style scoped>
.field-message {
  @apply typo-caption flex items-center gap-1.5;

  &[data-tone="error"] {
    @apply text-error;

    .field-message-mark {
      @apply bg-error text-error-content typo-micro font-bold;
    }
  }
  &[data-tone="success"] {
    @apply text-success;
  }
}

.field-message-mark {
  @apply inline-flex size-4 shrink-0 items-center justify-center rounded-full;
}
</style>
