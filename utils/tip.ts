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

// One bubble in the top layer, since a control's ::after stays under a later sibling, a frame or a clipping ancestor.
function floatingTip(): { show: (tip: HTMLElement, isHeld?: boolean) => void; hide: (keep?: string) => void } {
  let bubble: HTMLElement | undefined;
  let host: HTMLElement | undefined;
  let isHostHeld = false;
  let drawn = "";
  let frame = 0;

  function follow(): void {
    const text = host?.dataset.tip;
    const isPointed = isHostHeld || !!host?.matches(":hover, :focus-visible");
    const isShown = isPointed && !!host?.checkVisibility({ visibilityProperty: true });
    // Read every frame, since a control that fades out or hides under a still pointer sends no pointerout.
    if (!bubble || !host?.isConnected || !text || !isShown) return hide();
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

  function show(tip: HTMLElement, isHeld = false): void {
    isHostHeld = isHeld;
    if (host === tip) return;
    if (!bubble) {
      bubble = document.createElement("div");
      bubble.className = "tip-float";
      bubble.popover = "manual";
      bubble.setAttribute("aria-hidden", "true");
      document.body.append(bubble);
    }
    cancelAnimationFrame(frame);
    host = tip;
    drawn = "";
    // Reopened on every show, so it goes back above a dialog or popover opened since the last tip.
    if (bubble.matches(":popover-open")) bubble.hidePopover();
    bubble.showPopover();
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

let floating: ReturnType<typeof floatingTip> | undefined;
const floatingOf = (): ReturnType<typeof floatingTip> => (floating ??= floatingTip());

export const holdTip = (host?: HTMLElement): void => {
  if (!host) return floatingOf().hide(":hover, :focus-visible");
  place(host);
  floatingOf().show(host, true);
};

export function watchTips(): void {
  if (watching || typeof document === "undefined") return;
  watching = true;
  const root = document.documentElement;
  const bubble = floatingOf();
  let warming: ReturnType<typeof setTimeout> | undefined;
  let cooling: ReturnType<typeof setTimeout> | undefined;
  root.dataset.tipFloat = "";

  const enter = (event: FocusEvent | PointerEvent): void => {
    const tip = tipOf(event.target);
    if (!tip) return;
    place(tip);
    clearTimeout(cooling);
    clearTimeout(warming);
    if (!("tipWarm" in root.dataset)) warming = setTimeout(() => (root.dataset.tipWarm = ""), DURATION.tipDelay);
    if (event.type === "pointerover" || tip.matches(":focus-visible")) bubble.show(tip);
  };
  const leave = (event: FocusEvent | PointerEvent): void => {
    if (!tipOf(event.target) || tipOf(event.relatedTarget)) return;
    bubble.hide(event.type === "focusout" ? ":hover" : ":focus-visible");
    clearTimeout(warming);
    clearTimeout(cooling);
    cooling = setTimeout(() => delete root.dataset.tipWarm, DURATION.slow);
  };

  document.addEventListener("pointerover", enter);
  document.addEventListener("focusin", enter);
  document.addEventListener("pointerout", leave);
  document.addEventListener("focusout", leave);
}
