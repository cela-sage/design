<script lang="ts" setup>
import { computed, ref, watch } from "vue";
import { Feel } from "../utils/feel";
import { fadeOut } from "../utils/motion";
type Variant = "primary" | "secondary" | "soft" | "neutral" | "none";
type Size = "xs" | "sm" | "md" | "lg";

const {
  initials,
  interactive = false,
  online,
  size = "md",
  src,
  variant = "primary",
} = defineProps<{
  initials: string;
  interactive?: boolean;
  online?: boolean;
  size?: Size;
  src?: string;
  variant?: Variant;
}>();

function arrive(el: Element, done: () => void): void {
  void Feel.pop(el).then(done);
}

function leave(el: Element, done: () => void): void {
  const fade = fadeOut(el as HTMLElement);
  if (!fade) return done();
  void fade.then(done);
}

// A well-formed URL can still 404, and a broken image reads worse than initials.
const failed = ref(false);
watch(
  () => src,
  () => (failed.value = false),
);

// Not validation — `src` is already typed. This asks whether the string is a
// fetchable image URL at all, which decides photo versus initials.
const showPhoto = computed<boolean>(() => {
  if (failed.value || !src || !URL.canParse(src)) return false;
  const { protocol } = new URL(src);
  return protocol === "http:" || protocol === "https:";
});
</script>

<template>
  <div
    :class="{ 'avatar-interactive': interactive }"
    :data-photo="showPhoto"
    :data-size="size"
    :data-variant="variant"
    class="relative inline-flex items-center justify-center rounded-full border p-0.75 font-bold"
  >
    <!-- The photo rounds itself rather than the root clipping, so the online dot can sit on the edge. -->
    <img
      v-if="showPhoto"
      :alt="initials"
      :src="src"
      class="absolute inset-0 size-full rounded-full object-cover"
      @error="failed = true"
    />
    <template v-else>{{ initials }}</template>
    <Transition :css="false" @enter="arrive" @leave="leave">
      <span v-if="online" class="avatar-online breathe" />
    </Transition>
  </div>
</template>

<style scoped>
/* Selected bare, without a class, so a consumer's own scoped rule on the mark
   still outranks the variant — person.vue's dashed unknown edge needs that. */
[data-variant="primary"] {
  @apply border-primary bg-primary text-primary-content;
}
[data-variant="secondary"] {
  @apply border-secondary bg-secondary text-secondary-content;
}
[data-variant="soft"] {
  @apply border-transparent bg-primary-soft text-primary-deep;
}
[data-variant="neutral"] {
  @apply border-border-strong bg-sunken text-muted;
}
[data-variant="none"] {
  @apply bg-sunken text-muted border-transparent;
}

[data-photo="true"] {
  @apply p-0;
}

.avatar-online {
  @apply bg-success ring-raised absolute -right-px -bottom-px size-2.5 rounded-full ring-2;
}

/* xs–md are the design system's person-mark scale (20 / 24 / 32). */
[data-size="xs"] {
  @apply size-5 text-[8px];
}
[data-size="sm"] {
  @apply size-6 text-[10px];
}
[data-size="md"] {
  @apply size-8 text-xs;
}
[data-size="lg"] {
  @apply size-11 text-base;
}
</style>
