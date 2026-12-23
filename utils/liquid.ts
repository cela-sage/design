import type { InjectionKey } from "vue";

import type { Ink, Stage } from "../film";

/** Opened on the liquid's sheet, it adds its own ink to each frame. */
export type Pouring = (stage: Stage) => (now: number, inks: Ink[]) => void;

export interface Liquid {
  add: (pouring: Pouring) => () => void;
  goo: () => number;
}

export const LIQUID: InjectionKey<Liquid> = Symbol("liquid");
