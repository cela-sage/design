const reduced = (): boolean =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

const at = (scene: HTMLElement, seconds: number): void => {
  scene.style.setProperty("--ink-now", seconds.toFixed(4));
};

const frame = (scene: HTMLElement, index: number, fps: number): void => {
  at(scene, index / fps);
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

export const Clock = { at, frame, reduced, run };

export namespace Clock {
  export interface Run {
    from?: number;
    length: number;
    loop?: boolean;
    onEnd?: () => void;
    rate?: number;
  }
}
