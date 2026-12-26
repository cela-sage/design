import { Clock } from "./clock";
import type { Box } from "./place";

/** Where a panel holds its trigger: its first line, or the corner its first line stops before. */
export type Hold = "end" | "start";

export interface Seat {
  hold: Hold;
  /** The trigger's own width, which the panel is never narrower than. */
  width: number;
  /** How far the panel reaches past the trigger, on the side they share and above it. */
  x: number;
  y: number;
  /** What the first line leaves free at its end for a trigger in the corner. */
  room: number;
}

export interface Growth {
  home: Box;
  panel: HTMLElement;
  /** What the panel grows out of, whose fill and corner it starts with. */
  trigger?: HTMLElement;
  /** What fades in as the panel opens. It keeps its full size on the way, so no line wraps. */
  body?: HTMLElement;
  /** The trigger as the panel draws it, which travels from where the trigger stands. */
  twin?: HTMLElement;
  /** The corner that stays put. */
  corner?: { x: "end" | "start"; y: "end" | "start" };
}

const boxOf = (element: Element): Box => {
  const { height, left, top, width } = element.getBoundingClientRect();
  return { height, left, top, width };
};

const controlOf = (trigger: HTMLElement): HTMLElement => trigger.querySelector<HTMLElement>("button, a") ?? trigger;

const tokenOf = (panel: HTMLElement, name: string): string => getComputedStyle(panel).getPropertyValue(name).trim();

const lengthOf = (panel: HTMLElement, name: string): number => Number.parseFloat(tokenOf(panel, name)) || 0;

const millisecondsOf = (time: string): number => Number.parseFloat(time) * (time.endsWith("ms") ? 1 : 1000);

/** The gap between the trigger's edge and the first thing drawn in it. */
const indentOf = (control: HTMLElement): number => {
  const drawn = document.createRange();
  drawn.selectNodeContents(control);
  return drawn.getBoundingClientRect().left - control.getBoundingClientRect().left;
};

const isDrawn = (node: Node): boolean => node instanceof Element || !!node.textContent?.trim();

/** Its chevron, a last icon with something before it, turns to point back. */
const chevronOf = (control: HTMLElement): Element | undefined => {
  const parts = [...control.childNodes].filter(isDrawn);
  const last = parts.at(-1);
  return parts.length > 1 && last instanceof SVGElement ? last : undefined;
};

const copy = (trigger: HTMLElement, mouth: HTMLElement): void => {
  const twin = trigger.cloneNode(true);
  if (!(twin instanceof HTMLElement)) return;
  chevronOf(controlOf(twin))?.setAttribute("data-turns", "true");
  for (const named of twin.querySelectorAll("[id]")) named.removeAttribute("id");
  delete controlOf(twin).dataset.lent;
  twin.inert = true;
  mouth.replaceChildren(twin);
};

/** Seats the trigger on the panel's first line, so its first mark starts where the marks of the rows start. */
const seat = (panel: HTMLElement, trigger: HTMLElement, hold: Hold): Seat => {
  const control = controlOf(trigger);
  const { height, width } = control.getBoundingClientRect();
  const inset = lengthOf(panel, "--ink-inset");
  const row = lengthOf(panel, "--control-md");
  const y = inset + Math.max(0, row - height) / 2;
  if (hold === "end") return { hold, room: width + inset, width, x: inset + Math.max(0, row - width) / 2, y };
  const x = Math.max(0, inset + lengthOf(panel, "--ink-indent") - indentOf(control));
  return { hold, room: 0, width, x, y };
};

const homeOf = (trigger: HTMLElement): Box => boxOf(controlOf(trigger));

/** A box of the window as the panel's own left and top say it, whatever the panel is placed against. */
const frameOf = (panel: HTMLElement, { height, left, top, width }: Box): Keyframe => {
  const now = boxOf(panel);
  const own = getComputedStyle(panel);
  return {
    height: `${height}px`,
    left: `${left - now.left + Number.parseFloat(own.left)}px`,
    top: `${top - now.top + Number.parseFloat(own.top)}px`,
    width: `${width}px`,
  };
};

const CLEAR = "0 0 0 1px transparent, 0 16px 40px transparent";

const homeFrame = ({ home, panel, trigger }: Growth): Keyframe => {
  if (!trigger) return { ...frameOf(panel, home), boxShadow: CLEAR };
  const { backgroundColor, borderRadius } = getComputedStyle(controlOf(trigger));
  const corner = Math.min(Number.parseFloat(borderRadius) || 0, home.height / 2);
  return { ...frameOf(panel, home), backgroundColor, borderRadius: `${corner}px`, boxShadow: CLEAR };
};

/** The parts keep their full size while the box around them moves, so no line wraps on the way. */
const hold = (body?: HTMLElement): (() => void) => {
  if (!body) return () => {};
  const { height, width } = body.getBoundingClientRect();
  Object.assign(body.style, { flex: "none", height: `${height}px`, width: `${width}px` });
  return () => {
    for (const name of ["flex", "height", "width"]) body.style.removeProperty(name);
  };
};

/** How far the trigger's twin must stand from its seat for the panel at home to draw it where the trigger is. */
const strayOf = ({ corner, home, panel, twin }: Growth): string | undefined => {
  if (!twin) return;
  const to = boxOf(panel);
  const at = homeOf(twin);
  const x = corner?.x === "end" ? to.left + to.width - at.left - home.width : to.left - at.left;
  const y = corner?.y === "end" ? to.top + to.height - at.top - home.height : to.top - at.top;
  return `translate(${x}px, ${y}px)`;
};

const holders = new WeakMap<HTMLElement, HTMLElement>();

/** The trigger is drawn by the panel while the panel is there, or its words show twice wherever the window's edge pushes the panel off it. */
const take = ({ panel, trigger }: Growth): void => {
  if (!trigger) return;
  const control = controlOf(trigger);
  holders.set(control, panel);
  control.dataset.lent = "true";
};

/** Hands the trigger back, unless another panel took it meanwhile. */
const release = (trigger: HTMLElement, panel?: HTMLElement): void => {
  const control = controlOf(trigger);
  if (panel && holders.get(control) !== panel) return;
  holders.delete(control);
  delete control.dataset.lent;
};

const growing = new WeakMap<HTMLElement, Animation[]>();
const folded = new WeakMap<HTMLElement, () => void>();

const settled = (moves: Animation[]): Promise<unknown> => Promise.allSettled(moves.map((one) => one.finished));

const move = (growth: Growth, isOpening: boolean): Animation[] => {
  const { body, panel, twin } = growth;
  const { backgroundColor, borderRadius, boxShadow } = getComputedStyle(panel);
  const there = { ...frameOf(panel, boxOf(panel)), backgroundColor, borderRadius, boxShadow };
  const stray = strayOf(growth);
  const options: KeyframeAnimationOptions = {
    duration: millisecondsOf(tokenOf(panel, isOpening ? "--duration-base" : "--duration-quick")),
    easing: tokenOf(panel, "--ease-out"),
    fill: isOpening ? "none" : "forwards",
  };
  const parts: [Element | null | undefined, Keyframe, Keyframe][] = [
    [panel, homeFrame(growth), there],
    [body, { opacity: 0 }, { opacity: 1 }],
    [stray ? twin : undefined, { transform: stray }, { transform: "none" }],
    [twin?.querySelector("[data-turns]"), { rotate: "0deg" }, { rotate: "180deg" }],
  ];
  return parts.flatMap(([part, home, open]) =>
    part ? [part.animate(isOpening ? [home, open] : [open, home], options)] : [],
  );
};

/** A panel that is hidden when it closes, not removed, gets its own size back for the next time. */
const rest = (panel: HTMLElement): void => {
  folded.get(panel)?.();
  folded.delete(panel);
};

const open = async (growth: Growth): Promise<void> => {
  take(growth);
  if (Clock.reduced()) return;
  const { body, panel } = growth;
  rest(panel);
  const letGo = hold(body);
  const moves = move(growth, true);
  growing.set(panel, moves);
  await settled(moves);
  growing.delete(panel);
  letGo();
};

/** One that closes while it still opens turns round from where it is. A press on the way reaches the trigger under it. */
const close = async (growth: Growth): Promise<void> => {
  const { body, panel, trigger } = growth;
  if (Clock.reduced()) {
    if (trigger) release(trigger, panel);
    return;
  }
  const opening = growing.get(panel);
  for (const one of opening ?? []) {
    one.effect?.updateTiming({ fill: "both" });
    one.reverse();
  }
  const letGo = opening ? undefined : hold(body);
  const moves = opening ?? move(growth, false);
  panel.style.pointerEvents = "none";
  folded.set(panel, () => {
    panel.style.removeProperty("pointer-events");
    for (const one of moves) one.cancel();
    letGo?.();
  });
  await settled(moves);
  if (trigger) release(trigger, panel);
};

const isGrowing = (panel: HTMLElement): boolean => growing.has(panel);

export const Grow = { close, copy, homeOf, isGrowing, open, release, rest, seat };
