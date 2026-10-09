import { DURATION } from "./motion-tokens.gen";

const TIP = "[data-tip]:not(.tooltip)";
const placed = new WeakSet<HTMLElement>();
let watching = false;

function tipOf(target: EventTarget | null): HTMLElement | undefined { // external contract: DOM event targets are nullable
  return target instanceof Element ? (target.closest<HTMLElement>(TIP) ?? undefined) : undefined;
}

function place(tip: HTMLElement): void {
  if (!placed.has(tip) && (tip.dataset.tipSide || tip.dataset.tipAlign)) return;
  const box = tip.getBoundingClientRect();
  tip.dataset.tipSide = box.top + box.height / 2 > innerHeight / 2 ? "top" : "bottom";
  tip.dataset.tipAlign = box.left + box.width / 2 > innerWidth / 2 ? "end" : "start";
  placed.add(tip);
}

export function watchTips(): void {
  if (watching || typeof document === "undefined") return;
  watching = true;
  const root = document.documentElement;
  let warming: ReturnType<typeof setTimeout> | undefined;
  let cooling: ReturnType<typeof setTimeout> | undefined;

  const enter = (event: Event): void => {
    const tip = tipOf(event.target);
    if (!tip) return;
    place(tip);
    clearTimeout(cooling);
    clearTimeout(warming);
    if (!("tipWarm" in root.dataset)) warming = setTimeout(() => (root.dataset.tipWarm = ""), DURATION.tipDelay);
  };
  const leave = (event: FocusEvent | PointerEvent): void => {
    if (!tipOf(event.target) || tipOf(event.relatedTarget)) return;
    clearTimeout(warming);
    clearTimeout(cooling);
    cooling = setTimeout(() => delete root.dataset.tipWarm, DURATION.slow);
  };

  document.addEventListener("pointerover", enter);
  document.addEventListener("focusin", enter);
  document.addEventListener("pointerout", leave);
  document.addEventListener("focusout", leave);
}
