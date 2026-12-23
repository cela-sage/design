import type { Film } from "./film";

import { Clock } from "../utils/clock";

export interface Playing {
  length: number;
  redraw: () => void;
  stop: () => void;
}

/** Plays a film on the clock of the scene around `root`. A film is a picture of any moment, so a new size only draws it again. */
export const play = (root: HTMLElement, make: (root: HTMLElement) => Film): Playing => {
  const scene = root.closest<HTMLElement>(".ink-scene");
  if (!scene) throw new Error("Ink: a film plays inside a Scene");
  const sizeOf = (): string => `${root.offsetWidth} ${root.offsetHeight}`;
  let film = make(root);
  let size = sizeOf();
  const redraw = (): void => {
    film = make(root);
    film.render(Clock.now(scene));
  };
  const unfollow = Clock.follow(scene, (now) => film.render(now));
  const sizes = new ResizeObserver(() => {
    if (sizeOf() === size) return;
    size = sizeOf();
    redraw();
  });
  sizes.observe(root);
  const stop = (): void => {
    unfollow();
    sizes.disconnect();
  };
  return { length: film.length, redraw, stop };
};
