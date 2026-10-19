import { Feel } from "../utils/feel";
import type { Directive } from "vue";

const RELEASES = ["pointerup", "pointercancel", "pointerleave"] as const;
const cleanups = new WeakMap<HTMLElement, () => void>();

export const vSquash: Directive<HTMLElement> = {
  beforeUnmount(el) {
    cleanups.get(el)?.();
    cleanups.delete(el);
  },
  mounted(el) {
    let release = (): void => {};
    const down = (e: PointerEvent): void => {
      const icon = el.querySelector("svg");
      if (e.button > 0 || !icon) return;
      release = Feel.squash(icon);
    };
    const up = (): void => release();
    el.addEventListener("pointerdown", down);
    for (const type of RELEASES) el.addEventListener(type, up);
    cleanups.set(el, () => {
      el.removeEventListener("pointerdown", down);
      for (const type of RELEASES) el.removeEventListener(type, up);
    });
  },
};
