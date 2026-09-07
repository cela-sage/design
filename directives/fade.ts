import { fadeIn } from "../utils/motion";
import type { Directive } from "vue";

// Crossfade-in when the bound value changes (e.g. an icon whose component swaps).
// Same value-driven shape as v-flip / v-tween-count.
const seen = new WeakMap<HTMLElement, unknown>();

export const vFade: Directive<HTMLElement, unknown> = {
  mounted(el, binding) {
    seen.set(el, binding.value);
  },
  updated(el, binding) {
    if (Object.is(binding.value, seen.get(el))) return;
    seen.set(el, binding.value);
    fadeIn(el);
  },
};
