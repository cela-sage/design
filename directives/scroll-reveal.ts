import { reveal } from "../utils/motion";
import type { Directive, DirectiveBinding } from "vue";

type ScrollRevealOpts = {
  delay?: number;
  duration?: number;
  distance?: number;
};
type StaggerValue = {
  base?: number;
  step?: number;
  duration?: number;
  distance?: number;
};
type ScrollRevealValue = number | ScrollRevealOpts | StaggerValue | undefined;

const STAGGER_ATTR = "data-sr-stagger";

let sharedObserver: IntersectionObserver | null = null;
const optsMap = new WeakMap<Element, ScrollRevealOpts>();

function getObserver(): IntersectionObserver | null {
  if (typeof window === "undefined") return null;
  if (sharedObserver) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        reveal(el, optsMap.get(el) ?? {});
        sharedObserver?.unobserve(el);
        optsMap.delete(el);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
  );
  return sharedObserver;
}

function ssrDistance(v: ScrollRevealValue): number {
  return v && typeof v === "object" && typeof v.distance === "number"
    ? v.distance
    : 8;
}

// .stagger derives the delay from the element's position among sibling
// stagger elements, so call sites drop the hand-written `base + index * step`.
function staggerOpts(el: HTMLElement, v: ScrollRevealValue): ScrollRevealOpts {
  const o = (typeof v === "number" ? { base: v } : (v ?? {})) as StaggerValue;
  el.setAttribute(STAGGER_ATTR, "");
  const sibs = el.parentElement
    ? Array.from(
        el.parentElement.querySelectorAll(`:scope > [${STAGGER_ATTR}]`),
      )
    : [];
  const index = Math.max(0, sibs.indexOf(el));
  return {
    delay: (o.base ?? 0) + index * (o.step ?? 100),
    distance: o.distance,
    duration: o.duration,
  };
}

function plainOpts(v: ScrollRevealValue): ScrollRevealOpts {
  if (v == null) return {};
  if (typeof v === "number") return { delay: v };
  return v;
}

function resolveOpts(
  el: HTMLElement,
  binding: DirectiveBinding<ScrollRevealValue>,
): ScrollRevealOpts {
  return binding.modifiers.stagger
    ? staggerOpts(el, binding.value)
    : plainOpts(binding.value);
}

export const vScrollReveal: Directive<HTMLElement, ScrollRevealValue> = {
  beforeUnmount(el) {
    sharedObserver?.unobserve(el);
    optsMap.delete(el);
  },
  getSSRProps(binding) {
    return {
      style: `opacity: 0; transform: translateY(${ssrDistance(binding.value)}px);`,
    };
  },
  mounted(el, binding) {
    const opts = resolveOpts(el, binding);
    el.style.opacity = "0";
    el.style.transform = `translateY(${opts.distance ?? 8}px)`;
    optsMap.set(el, opts);
    getObserver()?.observe(el);
    // Safety net for async-mounted in-view content. The IntersectionObserver's
    // initial callback is unreliable when many rows mount in one tick — it can
    // report non-intersecting and never re-fire without a scroll, stranding
    // visible rows at opacity:0. Once layout settles, reveal anything in view the
    // observer hasn't already claimed; genuinely below-the-fold rows stay
    // observed and reveal on a real scroll.
    setTimeout(() => {
      if (!optsMap.has(el)) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        sharedObserver?.unobserve(el);
        optsMap.delete(el);
        reveal(el, opts);
      }
    }, 200);
  },
};
