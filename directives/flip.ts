import { flipIn, reveal } from "../utils/motion";
import type { Directive } from "vue";

// Vertical split-flap flip when the bound value changes — value-driven like
// v-tween-count. Mount records the value without animating (entrance is owned by
// the surrounding pop/reveal); only a change flips. Bind the smallest element
// that should flip (e.g. just the count span, not the whole label).
const seen = new WeakMap<HTMLElement, unknown>();

export const vFlip: Directive<HTMLElement, unknown> = {
  mounted(el, binding) {
    seen.set(el, binding.value);
  },
  updated(el, binding) {
    if (Object.is(binding.value, seen.get(el))) return;
    seen.set(el, binding.value);
    flipIn(el);
  },
};
