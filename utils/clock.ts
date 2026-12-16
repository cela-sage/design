/** The clock of a motion scene: who sets `--ink-now`, the scene's time in seconds, on a `data-clock="frame"` scene. */
export namespace Clock {
  export interface Run {
    /** Where the clock starts, in seconds. */
    from?: number;
    /** How long the scene is, in seconds. */
    length: number;
    /** Start again at the end. Without it the scene holds its last frame. */
    loop?: boolean;
    /** Called once when a scene that does not loop reaches its end. */
    onEnd?: () => void;
    /** 1 is real time, 0.5 half speed. */
    rate?: number;
  }

  /** Whether the person asked for less motion. A scene then holds one still frame and no clock runs. */
  export const reduced = (): boolean =>
    typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Show the scene as it is at `seconds`. */
  export const at = (scene: HTMLElement, seconds: number): void => {
    scene.style.setProperty("--ink-now", seconds.toFixed(4));
  };

  /** Show the scene as it is at a film's frame: `Clock.frame(scene, useCurrentFrame(), fps)`. */
  export const frame = (scene: HTMLElement, index: number, fps: number): void => {
    at(scene, index / fps);
  };

  /** Play the scene from now, one tick a frame. Returns the call that stops it. */
  export const run = (scene: HTMLElement, { from = 0, length, loop = false, onEnd, rate = 1 }: Run): (() => void) => {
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
}
