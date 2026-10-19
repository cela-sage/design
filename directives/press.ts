import { press } from "../utils/motion";
import type { Directive } from "vue";

const RELEASES = ["pointerup", "pointercancel", "pointerleave"] as const;
const cleanups = new WeakMap<HTMLElement, () => void>();

export const vPress: Directive<HTMLElement, unknown, "still"> = {
  beforeUnmount(el) {
    cleanups.get(el)?.();
    cleanups.delete(el);
  },
  mounted(el, { modifiers }) {
    let release = (): void => {};
    const down = (e: PointerEvent): void => {
      if (e.button > 0) return;
      release = press(el, { still: modifiers.still });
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
