import { press } from "../utils/motion";
import type { Directive } from "vue";

const handlers = new WeakMap<HTMLElement, (e: PointerEvent) => void>();

export const vPress: Directive<HTMLElement> = {
  beforeUnmount(el) {
    const handler = handlers.get(el);
    if (!handler) return;
    el.removeEventListener("pointerdown", handler);
    handlers.delete(el);
  },
  mounted(el) {
    const handler = () => {
      press(el);
    };
    el.addEventListener("pointerdown", handler);
    handlers.set(el, handler);
  },
};
