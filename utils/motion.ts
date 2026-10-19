import type { AutoLayout, JSAnimation, Spring, SpringParams } from "animejs";

import { DURATION, EASE_CSS } from "./motion-tokens.gen";

import {
  animate,
  createLayout,
  createSpring,
  createTimeline,
  cubicBezier,
  stagger,
  utils,
} from "animejs";

// Curation rules: animate state changes (not renders); one per surface;
// stagger ≤ 6; duration ladder fast 180 / base 300 / slow 400; reduced-motion
// always short-circuits and returns null.

export {
  animate,
  createLayout,
  createSpring,
  createTimeline,
  cubicBezier,
  stagger,
  utils,
};

// The whole ladder, generated from --duration-* in animation.css. Edit the CSS, not here.
export const MOTION_DURATION = DURATION;

export { EASE_CSS } from "./motion-tokens.gen";

// Curated curves. Built-in eases are too weak; these are the canonical
// strong variants. Mirror them in CSS via the --ease-* tokens in main.css so
// JS-driven and CSS-driven motion settle on identical curves.
//   out      — snappy enter/exit (the workhorse)
//   inOut    — morphs, crossfades, on-screen movement
//   standard — iOS-like drawer/panel/list repositioning
//   spring   — playful overshoot for pops
export const MOTION_EASE = {
  inOut: cubicBezier(0.77, 0, 0.175, 1),
  out: cubicBezier(0.23, 1, 0.32, 1),
  spring: "outBack(1.4)",
  standard: cubicBezier(0.32, 0.72, 0, 1),
} as const;

export const MOTION_SPRING = {
  bouncy: (): Spring => createSpring({ damping: 10, mass: 1, stiffness: 180 }),
  gentle: (): Spring => createSpring({ damping: 15, mass: 1, stiffness: 100 }),
  snappy: (): Spring => createSpring({ damping: 20, mass: 1, stiffness: 250 }),
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function reveal(
  el: HTMLElement,
  opts: { delay?: number; duration?: number; distance?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.opacity = "1";
    el.style.transform = "";
    return null;
  }
  const distance = opts.distance ?? 8;
  return animate(el, {
    delay: opts.delay ?? 0,
    duration: opts.duration ?? MOTION_DURATION.fast,
    ease: MOTION_EASE.out,
    opacity: [0, 1],
    translateY: [distance, 0],
  });
}

export function flipIn(
  el: HTMLElement,
  opts: { duration?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.opacity = "1";
    el.style.transform = "";
    return null;
  }
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.base,
    ease: MOTION_EASE.inOut,
    opacity: [0, 1],
    translateY: ["-0.55em", "0em"],
  });
}

export function fadeIn(
  el: HTMLElement,
  opts: { duration?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.opacity = "1";
    return null;
  }
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.fast,
    ease: MOTION_EASE.out,
    opacity: [0, 1],
  });
}

export function collapseX(
  el: HTMLElement,
  open: boolean,
  width: number,
  opts: { duration?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.width = open ? `${width}px` : "0px";
    el.style.opacity = open ? "1" : "0";
    return null;
  }
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.base,
    ease: MOTION_EASE.out,
    opacity: open ? 1 : 0,
    width: open ? width : 0,
  });
}

export function resizeX(
  el: HTMLElement,
  width: number,
  opts: { duration?: number; ease?: string } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.width = `${width}px`;
    return null;
  }
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.base,
    ease: opts.ease ?? MOTION_EASE.out,
    width,
  });
}

export function popIn(
  el: HTMLElement,
  opts: { duration?: number; from?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.opacity = "1";
    el.style.transform = "";
    return null;
  }
  const from = opts.from ?? 0.95;
  const animation = animate(el, {
    duration: opts.duration ?? MOTION_DURATION.fast,
    ease: MOTION_EASE.spring,
    opacity: [0, 1],
    scale: [from, 1],
  });
  // Leftover transform traps descendant backdrop-filter (glass samples this box).
  void animation.then(() => {
    el.style.opacity = "";
    el.style.transform = "";
    el.style.scale = "";
  });
  return animation;
}

export function popOut(
  el: HTMLElement,
  opts: { duration?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.opacity = "0";
    return null;
  }
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.fast,
    ease: MOTION_EASE.out,
    opacity: [1, 0],
    scale: [1, 0.96],
  });
}

export function slideTo(
  el: HTMLElement,
  to: { top?: number; height?: number; opacity?: number },
  opts: { duration?: number; ease?: string } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    if (to.top != null) el.style.top = `${to.top}px`;
    if (to.height != null) el.style.height = `${to.height}px`;
    if (to.opacity != null) el.style.opacity = String(to.opacity);
    return null;
  }
  return animate(el, {
    ...(to.top != null ? { top: to.top } : {}),
    ...(to.height != null ? { height: to.height } : {}),
    ...(to.opacity != null ? { opacity: to.opacity } : {}),
    duration: opts.duration ?? MOTION_DURATION.base,
    ease: opts.ease ?? MOTION_EASE.standard,
  });
}

export function crossFadeIn(
  el: HTMLElement,
  opts: { duration?: number; distance?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.opacity = "1";
    el.style.transform = "";
    return null;
  }
  const distance = opts.distance ?? 6;
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.base,
    ease: MOTION_EASE.out,
    opacity: [0, 1],
    translateX: [distance, 0],
  });
}

export function slideOut(
  el: HTMLElement,
  opts: {
    duration?: number;
    distance?: number;
    direction?: "up" | "down" | "left" | "right";
  } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.opacity = "0";
    return null;
  }
  const distance = opts.distance ?? 8;
  const dir = opts.direction ?? "up";
  const axis = dir === "up" || dir === "down" ? "translateY" : "translateX";
  const sign = dir === "up" || dir === "left" ? -1 : 1;
  // a union spread would leave an optional undefined key that animejs 4.5 types reject.
  const t: Record<string, number> = { [axis]: sign * distance };
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.fast,
    ease: MOTION_EASE.out,
    opacity: 0,
    ...t,
  });
}

export function fadeOut(
  el: HTMLElement,
  opts: { duration?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) {
    el.style.opacity = "0";
    return null;
  }
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.fast,
    ease: MOTION_EASE.out,
    opacity: 0,
  });
}

export function tweenCount(
  el: HTMLElement,
  from: number,
  to: number,
  opts: { duration?: number; format?: (n: number) => string } = {},
): JSAnimation | null {
  const format = opts.format ?? ((n) => String(Math.round(n)));
  if (prefersReducedMotion()) {
    el.textContent = format(to);
    return null;
  }
  const proxy = { value: from };
  return animate(proxy, {
    duration: opts.duration ?? 800,
    ease: MOTION_EASE.out,
    onUpdate: () => {
      el.textContent = format(proxy.value);
    },
    value: to,
  });
}

export function spring(opts?: SpringParams): Spring {
  return createSpring(opts);
}

export function pulse(
  el: HTMLElement,
  opts: { duration?: number; intensity?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) return null;
  const intensity = opts.intensity ?? 1.06;
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.slow,
    ease: MOTION_EASE.spring,
    scale: [1, intensity, 1],
  });
}

// WAAPI, not anime: an inline transform would be swallowed by a CSS transition on transform.
const pressing = new WeakMap<HTMLElement, Animation>();

export function press(el: HTMLElement, { still = false }: { still?: boolean } = {}): () => void {
  const moves = !still && !prefersReducedMotion();
  pressing.get(el)?.cancel();
  el.setAttribute("data-pressed", "");
  // A still press only tints, and its empty animation times how long the tint holds.
  const pressIn = el.animate(
    moves ? [{ transform: "none" }, { transform: "scale(.97)" }] : [],
    { duration: MOTION_DURATION.press, easing: EASE_CSS.out, fill: "forwards" },
  );
  pressing.set(el, pressIn);
  let released = false;
  return () => {
    if (released) return;
    released = true;
    // A quick tap lifts before the press lands, so the release waits for it, the same as a click.
    pressIn.finished.then(() => {
      if (pressing.get(el) !== pressIn) return;
      pressing.delete(el);
      pressIn.cancel();
      el.removeAttribute("data-pressed");
      if (!moves) return;
      el.animate(
        [{ transform: "scale(.97)" }, { transform: "scale(1.01)", offset: 0.6 }, { transform: "none" }],
        { duration: MOTION_DURATION.settle, easing: EASE_CSS.out },
      );
    }, () => {});
  };
}

export function shake(
  el: HTMLElement,
  opts: { distance?: number; duration?: number } = {},
): JSAnimation | null {
  if (prefersReducedMotion()) return null;
  const d = opts.distance ?? 6;
  return animate(el, {
    duration: opts.duration ?? MOTION_DURATION.burst,
    ease: "linear",
    translateX: [0, -d, d, -d * 0.66, d * 0.5, -d * 0.16, 0],
  });
}

/**
 * Cela points at an element — the "look here" pulse (`.cela-spotlight` in
 * animation.css). CSS-driven (off main thread, theme-token colors); this
 * helper just replays the class. Reduced-motion swaps the pulse for a brief
 * static tint via the stylesheet's own media query.
 */
export function spotlight(el: HTMLElement): void {
  el.classList.remove("cela-spotlight");
  // Force a reflow so re-adding the class restarts the animation.
  void el.offsetWidth;
  el.classList.add("cela-spotlight");
  if (prefersReducedMotion()) {
    setTimeout(() => el.classList.remove("cela-spotlight"), 1600);
    return;
  }
  el.addEventListener(
    "animationend",
    () => el.classList.remove("cela-spotlight"),
    { once: true },
  );
}

/**
 * The held spotlight — pulses until the user acknowledges (hovers or clicks
 * the element), so "look here" survives however long they take to look. A 12s
 * cap releases it for pointers that never arrive; reduced-motion holds the
 * static tint for the same window via the stylesheet.
 */
export function spotlightHold(el: HTMLElement): void {
  el.classList.remove("cela-spotlight", "cela-spotlight-hold");
  void el.offsetWidth;
  el.classList.add("cela-spotlight-hold");
  const release = () => {
    clearTimeout(timer);
    el.classList.remove("cela-spotlight-hold");
    el.removeEventListener("pointerenter", release);
    el.removeEventListener("click", release);
  };
  const timer = setTimeout(release, 12_000);
  el.addEventListener("pointerenter", release);
  el.addEventListener("click", release);
}

export function flip(
  root: HTMLElement | string,
  opts: {
    children?: string;
    properties?: string[];
    duration?: number;
    ease?: string;
    enterFrom?: Record<string, number | string>;
    leaveTo?: Record<string, number | string>;
  } = {},
): AutoLayout | null {
  if (prefersReducedMotion()) return null;
  return createLayout(root, {
    children: opts.children ?? "[data-flip-key]",
    duration: opts.duration ?? MOTION_DURATION.base,
    ease: opts.ease ?? MOTION_EASE.standard,
    enterFrom: opts.enterFrom ?? { opacity: 0, scale: 0.95 },
    leaveTo: opts.leaveTo ?? { opacity: 0, scale: 0.95 },
    properties: opts.properties ?? ["x", "y", "width", "height"],
  });
}
