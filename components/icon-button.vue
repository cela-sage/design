<script lang="ts" setup>
import { computed, useSlots, type Component } from "vue";
import { vPress } from "../directives/press";
import { vSquash } from "../directives/squash";
import Icon from "./icon.vue";
type Tone = "neutral" | "primary" | "success" | "destructive";
type Size = "xs" | "sm" | "md";
type Variant = "ghost" | "filled";

const {
  icon,
  label,
  tone = "neutral",
  size = "sm",
  variant = "ghost",
  iconSize = "md",
  type = "button",
  disabled,
  href,
  target,
  rel,
} = defineProps<{
  icon: Component;
  label?: string;
  tone?: Tone;
  size?: Size;
  variant?: Variant;
  iconSize?: "xs" | "sm" | "md" | "xl";
  disabled?: boolean;
  type?: "button" | "submit";
  href?: string;
  target?: string;
  rel?: string;
}>();

const slots = useSlots();

// Padding and type scale key off whether a label rode in on the slot, not off a prop.
const shape = computed(() => (slots.default ? "labeled" : "icon"));
const isLink = computed(() => !!href);
</script>

<template>
  <a
    v-if="isLink"
    v-press.still
    v-squash
    :href="disabled ? undefined : href"
    :aria-disabled="disabled || undefined"
    :aria-label="label"
    :data-shape="shape"
    :data-size="size"
    :data-tone="tone"
    :data-variant="variant"
    :rel="rel"
    :tabindex="disabled ? -1 : undefined"
    :target="target"
    :title="shape === 'icon' ? label : undefined"
    class="icon-button"
  >
    <Icon :icon="icon" :size="iconSize" />
    <span v-if="shape === 'labeled'">
      <slot />
    </span>
  </a>
  <button
    v-else
    v-press.still
    v-squash
    :aria-label="label"
    :data-shape="shape"
    :data-size="size"
    :data-tone="tone"
    :data-variant="variant"
    :disabled="disabled"
    :title="shape === 'icon' ? label : undefined"
    :type="type"
    class="icon-button"
  >
    <Icon :icon="icon" :size="iconSize" />
    <span v-if="shape === 'labeled'">
      <slot />
    </span>
  </button>
</template>

<style scoped>
.icon-button {
  @apply inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 outline-primary transition-colors;

  &[data-shape="icon"] {
    &[data-size="xs"] {
      @apply rounded-md p-1;
    }
    &[data-size="sm"] {
      @apply rounded-lg p-1.5;
    }
    &[data-size="md"] {
      @apply rounded-lg p-2;
    }
  }

  /* xs and sm share a labeled shape — a label sets the floor on how small it can read. */
  &[data-shape="labeled"] {
    &[data-size="xs"],
    &[data-size="sm"] {
      @apply typo-meta-strong rounded-md px-2 py-1;
    }
    &[data-size="md"] {
      @apply typo-body-strong rounded-lg px-2.5 py-1.5;
    }
  }

  /* The button never moves on press: its icon squashes and the button takes its hover tint at once. */
  &[data-pressed] {
    @apply transition-none;
  }

  &[data-variant="ghost"] {
    &[data-tone="neutral"] {
      @apply text-muted hover:bg-canvas hover:text-fg;

      &[data-pressed] {
        @apply bg-canvas text-fg;
      }
    }
    &[data-tone="primary"] {
      @apply text-muted hover:bg-canvas hover:text-primary;

      &[data-pressed] {
        @apply bg-canvas text-primary;
      }
    }
    &[data-tone="success"] {
      @apply text-muted hover:bg-success-soft hover:text-success;

      &[data-pressed] {
        @apply bg-success-soft text-success;
      }
    }
    &[data-tone="destructive"] {
      @apply text-subtle hover:bg-sunken hover:text-error;

      &[data-pressed] {
        @apply bg-sunken text-error;
      }
    }

    /* Read off a passed aria-pressed, not a prop: Vue casts an absent boolean to false, which would make every button a toggle. */
    &[aria-pressed="true"] {
      &[data-tone="neutral"] {
        @apply bg-sunken text-fg hover:bg-sunken hover:text-fg;
      }
      &[data-tone="primary"] {
        @apply bg-primary text-primary-content hover:bg-primary hover:text-primary-content;
      }
      &[data-tone="success"] {
        @apply bg-success-soft text-success hover:bg-success-soft hover:text-success;
      }
      &[data-tone="destructive"] {
        @apply bg-error-soft text-error hover:bg-error-soft hover:text-error;
      }
    }
  }

  &[data-variant="filled"] {
    &[data-tone="neutral"] {
      @apply bg-canvas text-fg hover:bg-sunken;

      &[data-pressed] {
        @apply bg-sunken;
      }
    }
    &[data-tone="primary"] {
      @apply bg-primary text-primary-content hover:opacity-90;

      &[data-pressed] {
        @apply opacity-90;
      }
    }
    &[data-tone="success"] {
      @apply bg-success text-success-content hover:opacity-90;

      &[data-pressed] {
        @apply opacity-90;
      }
    }
    &[data-tone="destructive"] {
      @apply bg-error text-error-content hover:opacity-90;

      &[data-pressed] {
        @apply opacity-90;
      }
    }
  }

  &:focus-visible {
    @apply focus-ring;
  }

  /* The anchor branch has no :disabled, so both spellings of the state are needed. */
  &:disabled,
  &[aria-disabled="true"] {
    @apply pointer-events-none cursor-not-allowed opacity-50;
  }
}
</style>
