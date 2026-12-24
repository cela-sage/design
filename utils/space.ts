import { nextTick } from "vue";

import { Clock } from "./clock";

interface Place {
  element: HTMLElement;
  /** The key of the thing it opens out of and folds back into. */
  from?: string;
  isCarried: boolean;
  look: { backgroundColor: string; borderRadius: string };
  rect: DOMRect;
}
type Places = Map<string, Place>;
interface Plan {
  arriving: HTMLElement[];
  named: HTMLElement[];
  reshaped: { from: Place; id: string; to: Place }[];
}

/** `lift` runs before the browser takes its picture of the page, so nothing that will move is left in it. */
export interface Follower {
  lift: () => void;
  look: () => () => void;
}
export const followers = new Set<Follower>();

const FOCUSABLE = 'a[href], button:not(:disabled), input, textarea, [tabindex]:not([tabindex="-1"])';
const LAST_IN_STEP = 8;

let count = 0;
let turn = 0;
let settle = (): void => {};

const look = (): Places => {
  const places: Places = new Map();
  for (const element of document.querySelectorAll<HTMLElement>("[data-space]")) {
    const { space: key, spaceFrom: from, spaceMove } = element.dataset;
    const rect = element.getBoundingClientRect();
    const isSeen = rect.width > 0 && rect.height > 0 && element.checkVisibility({ visibilityProperty: true });
    if (!key || places.has(key) || !isSeen) continue;
    const { backgroundColor, borderRadius } = getComputedStyle(element);
    places.set(key, {
      element,
      from,
      isCarried: spaceMove === "carry",
      look: { backgroundColor, borderRadius },
      rect,
    });
  }
  return places;
};

const isSameSize = (a: DOMRect, b: DOMRect): boolean =>
  Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 1;
const isSamePlace = (a: DOMRect, b: DOMRect): boolean =>
  isSameSize(a, b) && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1;

const nameAs = ({ element, isCarried }: Place, id: string): HTMLElement => {
  element.style.setProperty("view-transition-name", id);
  element.style.setProperty("view-transition-class", `ink-space ${isCarried ? "ink-carry" : "ink-grow"}`);
  return element;
};
const unname = (elements: Iterable<HTMLElement>): void => {
  for (const { style } of elements) {
    style.removeProperty("view-transition-name");
    style.removeProperty("view-transition-class");
  }
};

const nextId = (): string => {
  count += 1;
  return `ink-space-${count}`;
};

const isCarriedIn = (before: Places, after: Places, { element }: Place): boolean => {
  const key = element.parentElement?.closest<HTMLElement>("[data-space]")?.dataset.space ?? "";
  const [was, is] = [before.get(key), after.get(key)];
  return !!is && !(was && isSameSize(was.rect, is.rect));
};

const planOf = (before: Places, after: Places, ids: Map<string, string>): Plan => {
  const plan: Plan = { arriving: [], named: [], reshaped: [] };
  for (const [key, to] of after) {
    const was = before.get(key);
    // Left unnamed it stays live, so it can be pressed while the rest moves.
    if (was && isSamePlace(was.rect, to.rect)) continue;
    const from = was ?? before.get(to.from ?? "");
    if (!from) {
      if (!isCarriedIn(before, after, to)) plan.arriving.push(to.element);
      continue;
    }
    const id = (was && ids.get(key)) ?? nextId();
    plan.named.push(nameAs(to, id));
    if (!to.isCarried) plan.reshaped.push({ from, id, to });
  }
  for (const [key, from] of before) {
    const [id, home] = [ids.get(key), after.get(from.from ?? "")];
    if (id && home && !after.has(key)) plan.reshaped.push({ from, id, to: home });
  }
  return plan;
};

const frameOf = ({ look: { backgroundColor, borderRadius }, rect }: Place): Keyframe => ({
  backgroundColor,
  borderRadius,
  height: `${rect.height}px`,
  transform: `translate(${rect.x}px, ${rect.y}px)`,
  width: `${rect.width}px`,
});

/** The browser moves a box without its corners or its fill, and some frames blend its move with ours, so ours replaces it. */
const reshape = ({ from, id, to }: Plan["reshaped"][number]): Animation => {
  const root = document.documentElement;
  const pseudoElement = `::view-transition-group(${id})`;
  const { animationDuration, animationTimingFunction } = getComputedStyle(root, pseudoElement);
  for (const animation of root.getAnimations({ subtree: true })) {
    if (animation.effect instanceof KeyframeEffect && animation.effect.pseudoElement === pseudoElement)
      animation.cancel();
  }
  return root.animate([frameOf(from), frameOf(to)], {
    duration: Number.parseFloat(animationDuration) * 1000,
    easing: animationTimingFunction,
    fill: "both",
    pseudoElement,
  });
};

const arrive = (elements: HTMLElement[]): void => {
  for (const [index, element] of elements.entries()) {
    element.style.setProperty("--ink-order", String(Math.min(index, LAST_IN_STEP)));
    element.classList.add("ink-arrive");
  }
};
const settled = (elements: HTMLElement[]): void => {
  for (const element of elements) {
    element.style.removeProperty("--ink-order");
    element.classList.remove("ink-arrive");
  }
};

/** The keys around what has the focus, nearest first, each with what it folds back into. */
const holdersOf = (): string[] => {
  const keys: string[] = [];
  let holder = document.activeElement?.closest<HTMLElement>("[data-space]");
  while (holder) {
    const { space = "", spaceFrom = "" } = holder.dataset;
    keys.push(space, spaceFrom);
    holder = holder.parentElement?.closest<HTMLElement>("[data-space]");
  }
  return keys;
};
const refocus = (places: Places, holders: string[]): void => {
  if (document.activeElement && document.activeElement !== document.body) return;
  const key = holders.find((holder) => places.has(holder)) ?? "";
  const element = places.get(key)?.element;
  const target = element?.matches(FOCUSABLE) ? element : element?.querySelector<HTMLElement>(FOCUSABLE);
  target?.focus({ preventScroll: true });
};

/** No picture is taken, so only the ink on the page moves and it can answer every press. */
const flow = async (change: () => Promise<void> | void): Promise<void> => {
  const sends = [...followers].map((follower) => follower.look());
  await change();
  await nextTick();
  for (const send of sends) send();
};

/** Moves the screen from one state to the next. Whatever carries the same `data-space` on both sides is one thing, and travels. */
const move = async (change: () => Promise<void> | void): Promise<void> => {
  settle();
  settle = () => {};
  turn += 1;
  const own = turn;
  const holders = holdersOf();
  const apply = async (): Promise<Places> => {
    await flow(change);
    const after = look();
    refocus(after, holders);
    return after;
  };
  if (Clock.reduced() || !document.startViewTransition) {
    await apply();
    return;
  }

  const root = document.documentElement;
  const before = look();
  const ids = new Map([...before.keys()].map((key) => [key, nextId()]));
  const old = [...before].map(([key, place]) => nameAs(place, ids.get(key) ?? "none"));
  let plan: Plan = { arriving: [], named: [], reshaped: [] };
  let shapes: Animation[] = [];
  root.dataset.spaceMoving = "true";
  for (const follower of followers) follower.lift();
  settle = () => {
    unname([...old, ...plan.named]);
    settled(plan.arriving);
    for (const shape of shapes) shape.cancel();
    delete root.dataset.spaceMoving;
  };

  const transition = document.startViewTransition(async () => {
    if (own === turn) unname(old);
    const after = await apply();
    if (own !== turn) return;
    plan = planOf(before, after, ids);
    arrive(plan.arriving);
  });
  // A move that another one cuts short is never ready, and that is fine: the screen is already where it was going.
  transition.ready.then(
    () => {
      if (own === turn) shapes = plan.reshaped.map(reshape);
    },
    () => undefined,
  );
  try {
    await transition.finished;
  } finally {
    if (own === turn) settle();
  }
};

export const Space = { flow, move };
