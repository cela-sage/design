import { tweenCount } from "../utils/motion";
import type { Directive } from "vue";

type TweenCountOpts = {
  value: number;
  from?: number;
  duration?: number;
  format?: (n: number) => string;
};
type TweenCountValue = number | TweenCountOpts;

function normalize(v: TweenCountValue): TweenCountOpts {
  return typeof v === "number" ? { value: v } : v;
}

const currentValue = new WeakMap<HTMLElement, number>();

export const vTweenCount: Directive<HTMLElement, TweenCountValue> = {
  getSSRProps() {
    return { style: "visibility: hidden;" };
  },
  mounted(el, binding) {
    const opts = normalize(binding.value);
    el.style.visibility = "";
    tweenCount(el, opts.from ?? 0, opts.value, opts);
    currentValue.set(el, opts.value);
  },
  updated(el, binding) {
    const opts = normalize(binding.value);
    const current = currentValue.get(el) ?? 0;
    if (opts.value === current) return;
    tweenCount(el, current, opts.value, opts);
    currentValue.set(el, opts.value);
  },
};
