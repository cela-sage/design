const LOOPS = new Set(["ink-breathe", "ink-breathe-dot", "ink-ripple"]);
const FRAME_MS = 50;

const step = (animation: Animation): void => {
  if (!(animation instanceof CSSAnimation) || !LOOPS.has(animation.animationName)) return;
  const { effect } = animation;
  if (!effect) return;
  const frames = Math.round(Number(effect.getTiming().duration) / FRAME_MS);
  effect.updateTiming({ easing: `steps(${frames})` });
  animation.startTime = 0;
};

let isKept = false;

/** Steps every pulse and ripple on the page together, 20 times a second, because the browser redraws the window for each frame in which one of them moves. */
const keep = (): void => {
  if (isKept) return;
  isKept = true;
  document.addEventListener("animationstart", ({ animationName, target }) => {
    if (LOOPS.has(animationName) && target instanceof Element) target.getAnimations({ subtree: true }).forEach(step);
  });
  document.getAnimations().forEach(step);
};

export const Pulse = { keep };
