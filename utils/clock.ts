const RUSH = 6;

const reduced = (): boolean =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

const at = (scene: HTMLElement, seconds: number): void => {
  scene.style.setProperty("--ink-now", seconds.toFixed(4));
};

const frame = (scene: HTMLElement, index: number, fps: number): void => {
  at(scene, index / fps);
};

const isOwn = (scene: HTMLElement, animation: Animation): boolean => {
  if (!(animation.effect instanceof KeyframeEffect)) return false;
  const { target } = animation.effect;
  return target === scene || !!target?.matches(".ink-cue");
};

const moves = (scene: HTMLElement): Animation[] =>
  scene.getAnimations({ subtree: true }).filter((animation) => isOwn(scene, animation));

const now = (scene: HTMLElement): number => {
  const isHosted = scene.dataset.clock === "frame" || scene.dataset.clock === "loop";
  if (isHosted || reduced()) return Number(getComputedStyle(scene).getPropertyValue("--ink-now")) || 0;
  const clock = scene
    .getAnimations()
    .find((animation) => animation instanceof CSSAnimation && animation.animationName === "ink-scene");
  return Number(clock?.currentTime ?? 0) / 1000;
};

const seek = (scene: HTMLElement, seconds: number): void => {
  for (const move of moves(scene)) {
    move.currentTime = seconds * 1000;
    move.updatePlaybackRate(1);
    if (move.playState === "finished") move.play();
  }
};

const hurry = (scene: HTMLElement): void => {
  for (const move of moves(scene)) move.updatePlaybackRate(RUSH);
};

/** Calls `draw` with the scene's time whenever that changes, so what script draws keeps step with what CSS moves. */
const follow = (scene: HTMLElement, draw: (now: number) => void): (() => void) => {
  let handle = 0;
  let isSeen = true;
  let last: number | undefined;
  const watcher = new IntersectionObserver(([entry]) => {
    isSeen = entry?.isIntersecting ?? true;
  });
  const tick = (): void => {
    handle = requestAnimationFrame(tick);
    if (!isSeen) return;
    const time = now(scene);
    if (time === last) return;
    last = time;
    draw(time);
  };
  watcher.observe(scene);
  tick();
  return () => {
    cancelAnimationFrame(handle);
    watcher.disconnect();
  };
};

const run = (scene: HTMLElement, { from = 0, length, loop = false, onEnd, rate = 1 }: Clock.Run): (() => void) => {
  if (reduced()) return () => {};
  let handle = 0;
  let start: number | undefined;
  const tick = (time: number): void => {
    start ??= time;
    const elapsed = from + ((time - start) / 1000) * rate;
    if (!loop && elapsed >= length) {
      at(scene, length);
      onEnd?.();
      return;
    }
    at(scene, elapsed % length);
    handle = requestAnimationFrame(tick);
  };
  at(scene, from);
  handle = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(handle);
};

export const Clock = { at, follow, frame, hurry, now, reduced, run, seek };

export namespace Clock {
  export interface Run {
    from?: number;
    length: number;
    loop?: boolean;
    onEnd?: () => void;
    rate?: number;
  }
}
