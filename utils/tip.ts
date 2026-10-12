import { tipParts } from "./kbd";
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

function isKeyed(tip: HTMLElement): boolean {
  return !!tip.dataset.tip?.includes("{");
}

function caps(keys: string[]): HTMLElement {
  const group = document.createElement("span");
  const row = document.createElement("span");
  group.className = "kbd";
  group.dataset.tone = "inverse";
  row.className = "kbd-caps";
  row.append(...keys.map((key) => Object.assign(document.createElement("kbd"), { textContent: key })));
  group.append(row);
  return group;
}

// A pseudo-element holds only text, so a tip with keycaps is drawn as one fixed element that follows its control.
function keyedTips(): { show: (tip: HTMLElement) => void; hide: (keep?: string) => void } {
  let bubble: HTMLElement | undefined;
  let host: HTMLElement | undefined;
  let drawn = "";
  let frame = 0;

  function follow(): void {
    if (!bubble || !host?.isConnected || !isKeyed(host)) return hide();
    const text = host.dataset.tip ?? "";
    if (text !== drawn) {
      drawn = text;
      bubble.replaceChildren(...tipParts(text).map((part) => (Array.isArray(part) ? caps(part) : part)));
    }
    const box = host.getBoundingClientRect();
    const { clientHeight, clientWidth } = document.documentElement;
    const side = host.dataset.tipSide === "top" ? "top" : "bottom";
    const align = host.dataset.tipAlign ?? "end";
    bubble.dataset.tipSide = side;
    bubble.dataset.tipAlign = align;
    Object.assign(bubble.style, {
      bottom: side === "top" ? `${clientHeight - box.top}px` : "",
      left: align === "end" ? "" : `${align === "center" ? box.left + box.width / 2 : box.left}px`,
      right: align === "end" ? `${clientWidth - box.right}px` : "",
      top: side === "top" ? "" : `${box.bottom}px`,
    });
    frame = requestAnimationFrame(follow);
  }

  function show(tip: HTMLElement): void {
    if (host === tip) return;
    if (!bubble) {
      bubble = document.createElement("div");
      bubble.className = "tip-float";
      bubble.setAttribute("aria-hidden", "true");
      document.body.append(bubble);
    }
    cancelAnimationFrame(frame);
    host = tip;
    drawn = "";
    follow();
    if (host !== tip) return;
    // Commits the closed state first, so opening transitions instead of snapping in.
    bubble.getBoundingClientRect();
    bubble.dataset.open = "";
  }

  function hide(keep?: string): void {
    if (keep && host?.matches(keep)) return;
    cancelAnimationFrame(frame);
    host = undefined;
    if (bubble) delete bubble.dataset.open;
  }

  return { hide, show };
}

export function watchTips(): void {
  if (watching || typeof document === "undefined") return;
  watching = true;
  const root = document.documentElement;
  const keyed = keyedTips();
  let warming: ReturnType<typeof setTimeout> | undefined;
  let cooling: ReturnType<typeof setTimeout> | undefined;

  const enter = (event: FocusEvent | PointerEvent): void => {
    const tip = tipOf(event.target);
    if (!tip) return;
    place(tip);
    clearTimeout(cooling);
    clearTimeout(warming);
    if (!("tipWarm" in root.dataset)) warming = setTimeout(() => (root.dataset.tipWarm = ""), DURATION.tipDelay);
    if (!isKeyed(tip)) keyed.hide();
    else if (event.type === "pointerover" || tip.matches(":focus-visible")) keyed.show(tip);
  };
  const leave = (event: FocusEvent | PointerEvent): void => {
    if (!tipOf(event.target) || tipOf(event.relatedTarget)) return;
    keyed.hide(event.type === "focusout" ? ":hover" : ":focus-visible");
    clearTimeout(warming);
    clearTimeout(cooling);
    cooling = setTimeout(() => delete root.dataset.tipWarm, DURATION.slow);
  };

  document.addEventListener("pointerover", enter);
  document.addEventListener("focusin", enter);
  document.addEventListener("pointerout", leave);
  document.addEventListener("focusout", leave);
}
