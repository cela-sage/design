<script lang="ts">
import { computed } from "vue";
import ResponsiveBox from "./responsive-box.vue";
export const PADS = ["lg", "md", "none", "sm", "xs"] as const;
export type Pad = (typeof PADS)[number];
export const TONES = [
  "error",
  "info",
  "neutral",
  "primary",
  "success",
  "warning",
] as const;
export type Tone = (typeof TONES)[number];
export const SHAPES = ["island", "pill"] as const;
export type Shape = (typeof SHAPES)[number];
export const VARIANTS = [
  "banner",
  "card",
  "divided",
  "flat",
  "glass",
  "canvas",
  "glass-liquid",
  "invisible",
  "raised",
  "section",
  "sunken",
] as const;
export type Variant = (typeof VARIANTS)[number];
export type Responsive = {
  anchorX?: "end" | "start";
  anchorY?: "end" | "start";
  /** `height` leaves width to the parent — a full-width block that only grows down. */
  axis?: "both" | "height";
  /** Renders the same-named slot. Reach for UiResponsiveBox itself to have the
      slot names type-checked — making Surface generic would cost every story its
      `Meta<typeof Surface>` arg typing. */
  case?: string;
  /** Which axis leads, so the box squares up in two beats rather than one slide. */
  order?: "both" | "height" | "width";
};
</script>
<script lang="ts" setup>
// Chrome only — teleport/dismiss/scrim live on the floating primitives that wrap this.
import { vLiquidGlass } from "../directives/liquid-glass";

const {
  as,
  interactive = false,
  pad,
  responsive,
  shape,
  tone = "neutral",
  variant = "card",
} = defineProps<{
  as?: string;
  interactive?: boolean;
  pad?: Pad;
  /** Mounts UiResponsiveBox around the slot, which owns every size tween. */
  responsive?: Responsive | boolean;
  /** Forced radius, so a caller's own can't outrank it. */
  shape?: Shape;
  /** Soft tint — drives `banner`, ignored by structural variants. */
  tone?: Tone;
  variant?: Variant;
}>();

const tag = computed(() => as ?? (variant === "section" ? "section" : "div"));

const refracting = computed(() => variant === "glass-liquid");

const sizing = computed<Responsive>(() =>
  typeof responsive === "object" ? responsive : {},
);

const PAD_DEFAULT: Record<Variant, Pad> = {
  banner: "sm",
  canvas: "md",
  card: "lg",
  divided: "none",
  flat: "lg",
  glass: "md",
  "glass-liquid": "md",
  invisible: "none",
  raised: "md",
  section: "none",
  sunken: "md",
};
</script>

<template>
  <!-- State attributes are namespaced: a caller's own data-variant arrives here
       as a fallthrough attr and would otherwise overwrite ours. -->
  <component
    :is="tag"
    v-liquid-glass="refracting"
    :data-surface="variant"
    :data-surface-interactive="interactive"
    :data-surface-pad="pad ?? PAD_DEFAULT[variant]"
    :data-surface-responsive="!!responsive"
    :data-surface-shape="shape"
    :data-surface-tone="tone"
  >
    <ResponsiveBox
      v-if="responsive"
      :anchor-x="sizing.anchorX"
      :anchor-y="sizing.anchorY"
      :axis="sizing.axis"
      :case="sizing.case"
      :order="sizing.order"
    >
      <!-- Forwarded by name: rendering only <slot /> would drop every named case. -->
      <template v-for="(_, name) in $slots" #[name]>
        <slot :name="name" />
      </template>
    </ResponsiveBox>
    <slot v-else />
  </component>
</template>

<style scoped>
/* `invisible` and `section` are deliberate no-chrome surfaces — nothing to emit. */

/* Layout-free by design — sizing is UiResponsiveBox's, so nothing here fights it. */
[data-surface] {
  @apply surface;
}

[data-surface="banner"] {
  @apply surface-banner;
}

[data-surface="canvas"] {
  @apply surface-canvas;
}

[data-surface="card"] {
  @apply surface-card;
}

[data-surface="divided"] {
  @apply surface-divided;
}

/* The render vocabulary draws every box as a border with no shadow. */
[data-surface="flat"] {
  @apply surface-flat;
}

[data-surface="glass"] {
  @apply surface-glass;
}

[data-surface="glass-liquid"] {
  @apply surface-glass-liquid;
}

[data-surface="raised"] {
  @apply surface-raised;
}

[data-surface="sunken"] {
  @apply surface-sunken;
}

[data-surface-pad="lg"] {
  @apply p-6;
}
[data-surface-pad="md"] {
  @apply p-5;
}
[data-surface-pad="sm"] {
  @apply px-5 py-3;
}
[data-surface-pad="xs"] {
  @apply px-3 py-2.5;
}

[data-surface-interactive="true"] {
  @apply cursor-pointer;
  @apply hover:shadow-md active:scale-[0.99];
}

[data-surface-shape="island"] {
  @apply rounded-3xl!;
}

/* Finite, not rounded-full: `calc(infinity * 1px)` clears fully-round in the first
   frame, so a radius transition to or from it reads as a snap. 2rem is past half
   the height of every pill surface, so it still renders fully round. */
[data-surface-shape="pill"] {
  @apply rounded-4xl!;
}

@media (prefers-reduced-motion: reduce) {
  [data-surface] {
    --surface-identity: backdrop-filter 0ms;
    --surface-structure: scale 0ms;
  }
}
</style>
