import { fadeOut, prefersReducedMotion, reveal } from "../utils/motion";
import type { Directive } from "vue";

type RevealOpts = { delay?: number; duration?: number; distance?: number };
type RevealValue = number | RevealOpts | undefined;

function normalize(value: RevealValue): RevealOpts {
  if (value == null) return {};
  if (typeof value === "number") return { delay: value };
  return value;
}

export const vReveal: Directive<HTMLElement, RevealValue> = {
  getSSRProps(binding) {
    const { distance = 8 } = normalize(binding.value);
    return {
      style: `opacity: 0; transform: translateY(${distance}px);`,
    };
  },
  mounted(el, binding) {
    const opts = normalize(binding.value);
    const distance = opts.distance ?? 8;
    el.style.opacity = "0";
    el.style.transform = `translateY(${distance}px)`;
    reveal(el, opts);
  },
  beforeUnmount(el) {
    if (!el.parentNode || prefersReducedMotion()) return;
    const clone = el.cloneNode(true) as HTMLElement;
    el.parentNode.insertBefore(clone, el.nextSibling);
    fadeOut(clone)
      ?.then(() => clone.remove())
      .catch(() => clone.remove());
  },
};
