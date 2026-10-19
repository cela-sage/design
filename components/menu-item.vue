<script lang="ts" setup>
import { Check } from "@lucide/vue";
import type { Component } from "vue";
import { vPress } from "../directives/press";
import { Feel } from "../utils/feel";
import Icon from "./icon.vue";
type Tone = "neutral" | "destructive";

const {
  icon,
  tone = "neutral",
  to,
  disabled,
  ariaPressed,
} = defineProps<{
  icon?: Component;
  tone?: Tone;
  to?: string;
  disabled?: boolean;
  ariaPressed?: boolean;
}>();

// The click that checked it, so a keyboard pick lands the check without motion.
let cause: Event | undefined;

function landCheck(el: Element, done: () => void): void {
  void Feel.pop(el, { event: cause }).then(done);
}
</script>

<template>
  <NuxtLink
    v-if="to"
    v-press.still
    :data-tone="tone"
    :to="to"
    class="menu-item flex w-full items-center gap-2.5"
  >
    <Icon v-if="icon" :icon="icon" size="sm" />
    <slot />
  </NuxtLink>
  <button
    v-else
    v-press.still
    :aria-pressed="ariaPressed"
    :data-tone="tone"
    :disabled="disabled"
    class="menu-item flex w-full items-center gap-2.5"
    type="button"
    @click="cause = $event"
  >
    <Icon v-if="icon" :icon="icon" size="sm" />
    <slot />
    <Transition :css="false" @enter="landCheck">
      <Icon v-if="ariaPressed" :icon="Check" class="menu-item-check" size="sm" />
    </Transition>
  </button>
</template>

<style scoped>
/* Rows never move on press: the pressed row takes its hover tint at once. */
.menu-item {
  @apply typo-body cursor-pointer rounded-2xl px-2 py-1.5 text-left outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50;

  &[data-pressed] {
    @apply transition-none;
  }

  &[data-tone="neutral"] {
    @apply text-muted;

    &:hover,
    &:focus-visible,
    &[data-pressed] {
      @apply text-fg bg-primary-soft;
    }
  }
  &[data-tone="destructive"] {
    @apply text-muted;

    &:hover,
    &:focus-visible,
    &[data-pressed] {
      @apply text-error bg-error-soft;
    }
  }

  &[aria-pressed="true"] {
    @apply text-fg;
  }
}

.menu-item-check {
  @apply text-primary ml-auto shrink-0;
}
</style>
