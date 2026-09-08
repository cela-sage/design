<script lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, ref, shallowReactive, useTemplateRef, type InjectionKey, type Ref } from "vue";
import { useShortcuts } from "../composables/useShortcuts";
import { Layer, Phase } from "../types/keys";
import { DURATION } from "../utils/motion-tokens.gen";
import CanvasSelection from "./canvas/selection.vue";
import IconButton from "./icon-button.vue";
import Surface from "./surface.vue";
import { Minus, Plus } from "@lucide/vue";

export interface CanvasViewport {
  x: number;
  y: number;
  zoom: number;
}

export interface CanvasPoint {
  x: number;
  y: number;
}

/** Canvas-local screen pixels, measured from the canvas box rather than the page. */
export interface CanvasRect {
  height: number;
  left: number;
  top: number;
  width: number;
}

export interface CanvasMenuEvent {
  clientX: number;
  clientY: number;
  /** Where the click landed on the plane, so a new piece can be dropped there. */
  plane: CanvasPoint;
  targetId?: string;
}

export interface CanvasEntry {
  el: HTMLElement;
  move: (delta: CanvasPoint) => void;
  resize: (width: number) => void;
}

export interface CanvasContext {
  beginItemDrag: (id: string, event: PointerEvent) => void;
  beginItemResize: (id: string, event: PointerEvent) => void;
  dragging: Readonly<Ref<boolean>>;
  isSelected: (id: string) => boolean;
  register: (id: string, entry: CanvasEntry) => void;
  spaceHeld: Readonly<Ref<boolean>>;
  unregister: (id: string) => void;
  zOf: (id: string) => number;
  zoom: Readonly<Ref<number>>;
}

export const CANVAS: InjectionKey<CanvasContext> = Symbol("canvas");

export function capturePointer(el: HTMLElement, pointerId: number): void {
  try {
    el.setPointerCapture(pointerId);
  } catch {
    // synthetic pointers have no active id — the drag works uncaptured
  }
}
</script>

<script lang="ts" setup>
const viewport = defineModel<CanvasViewport>("viewport", {
  default: () => ({ x: 0, y: 0, zoom: 1 }),
});
const selection = defineModel<string[]>("selection", { default: () => [] });
// Raised while a marquee runs. The canvas is the only writer; a consumer binds it
// to suppress text selection or move its own cursor out of the way.
const selecting = defineModel<boolean>("selecting", { default: false });

const emit = defineEmits<{ menu: [event: CanvasMenuEvent] }>();

const ZOOM_MIN = 0.25;
const ZOOM_MAX = 2.5;
const ZOOM_STEP = 1.5;
const PAN_MARGIN = 1024;
const FIT_PAD = 64;
const ORGANIZE_GAP = 32;
// Below this the gesture was a click, not a marquee. Screen px, so zoom-neutral.
const MARQUEE_SLOP = 4;
// Edge-pan measures in screen px and seconds, so the pull feels equal at any zoom.
const EDGE_ZONE = 72;
const EDGE_SPEED = 1200;
// A stalled frame resumes with one 30fps step rather than a lurch.
const EDGE_FRAME_CAP = 1 / 30;

const rootEl = useTemplateRef<HTMLElement>("rootEl");
const planeEl = useTemplateRef<HTMLElement>("planeEl");
const panning = ref(false);
const dragging = ref(false);
const spaceHeld = ref(false);
const hovered = ref(false);
// Buttons animate one zoom step; gestures stay direct so tracking never lags.
const animated = ref(false);

const marquee = ref<CanvasRect>();
const items = shallowReactive(new Map<string, CanvasEntry>());
const stack = shallowReactive(new Map<string, number>());
let zSeq = 0;

const isSelected = (id: string): boolean => selection.value.includes(id);

function setSelection(ids: string[]): void {
  selection.value = [...new Set(ids)];
}

// Sorted first, so lifting a set cannot reshuffle how its own cards overlap.
function raise(ids: string[]): void {
  const ordered = [...ids].sort(
    (a, b) => (stack.get(a) ?? 0) - (stack.get(b) ?? 0),
  );
  for (const id of ordered) stack.set(id, ++zSeq);
}

provide(CANVAS, {
  beginItemDrag,
  beginItemResize,
  dragging,
  isSelected,
  register: (id, entry) => {
    items.set(id, entry);
    stack.set(id, ++zSeq);
  },
  // Pruning here is what stops a deleted item leaving a ghost id in the set.
  unregister: (id) => {
    items.delete(id);
    stack.delete(id);
    if (isSelected(id)) setSelection(selection.value.filter((s) => s !== id));
  },
  spaceHeld,
  zOf: (id) => stack.get(id) ?? 0,
  zoom: computed(() => viewport.value.zoom),
});

function boxOf(
  els: HTMLElement[],
): { maxX: number; maxY: number; minX: number; minY: number } | undefined {
  if (!els.length) return;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const el of els) {
    minX = Math.min(minX, el.offsetLeft);
    minY = Math.min(minY, el.offsetTop);
    maxX = Math.max(maxX, el.offsetLeft + el.offsetWidth);
    maxY = Math.max(maxY, el.offsetTop + el.offsetHeight);
  }
  return { maxX, maxY, minX, minY };
}

function contentBounds():
  | { maxX: number; maxY: number; minX: number; minY: number }
  | undefined {
  const box = boxOf([...(planeEl.value?.children ?? [])] as HTMLElement[]);
  if (!box) return;
  /* The margin has to outgrow the window, not sit at a fixed plane distance. A world
     smaller than the viewport — a few cards at low zoom — otherwise hits clamp()'s
     centring branch on every frame, which pins the plane to one point and reads as
     a canvas that cannot be dragged at all. */
  const rect = rootEl.value?.getBoundingClientRect();
  const room = rect
    ? Math.max(rect.width, rect.height) / viewport.value.zoom
    : 0;
  const margin = Math.max(PAN_MARGIN, room);
  return {
    maxX: box.maxX + margin,
    maxY: box.maxY + margin,
    minX: box.minX - margin,
    minY: box.minY - margin,
  };
}

// A window larger than the padded world holds the content centered, never adrift.
function clamp(next: CanvasViewport): CanvasViewport {
  const rect = rootEl.value?.getBoundingClientRect();
  const bounds = contentBounds();
  if (!rect || !bounds) return next;
  const axis = (
    pan: number,
    size: number,
    min: number,
    max: number,
  ): number => {
    const lo = size - max * next.zoom;
    const hi = -min * next.zoom;
    return lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, pan));
  };
  return {
    ...next,
    x: axis(next.x, rect.width, bounds.minX, bounds.maxX),
    y: axis(next.y, rect.height, bounds.minY, bounds.maxY),
  };
}

/* Screen to plane. Marquee anchors are stored in plane space so a wheel-pan
   mid-drag leaves the rectangle pinned to the content it started on. */
function planePoint(clientX: number, clientY: number): CanvasPoint {
  const rect = rootEl.value?.getBoundingClientRect();
  if (!rect) return { x: 0, y: 0 };
  const { x, y, zoom } = viewport.value;
  return {
    x: (clientX - rect.left - x) / zoom,
    y: (clientY - rect.top - y) / zoom,
  };
}

function marqueeRect(a: CanvasPoint, b: CanvasPoint): CanvasRect {
  const { x, y, zoom } = viewport.value;
  return {
    height: Math.abs(a.y - b.y) * zoom,
    left: x + Math.min(a.x, b.x) * zoom,
    top: y + Math.min(a.y, b.y) * zoom,
    width: Math.abs(a.x - b.x) * zoom,
  };
}

// Touching counts as a hit, so a marquee never has to swallow a card whole.
function hits(a: CanvasPoint, b: CanvasPoint): string[] {
  const minX = Math.min(a.x, b.x);
  const maxX = Math.max(a.x, b.x);
  const minY = Math.min(a.y, b.y);
  const maxY = Math.max(a.y, b.y);
  const ids: string[] = [];
  for (const [id, entry] of items) {
    const { offsetHeight, offsetLeft, offsetTop, offsetWidth } = entry.el;
    if (
      offsetLeft <= maxX &&
      offsetLeft + offsetWidth >= minX &&
      offsetTop <= maxY &&
      offsetTop + offsetHeight >= minY
    ) {
      ids.push(id);
    }
  }
  return ids;
}

function zoomAt(clientX: number, clientY: number, factor: number): void {
  const rect = rootEl.value?.getBoundingClientRect();
  if (!rect) return;
  const { x, y, zoom } = viewport.value;
  const next = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom * factor));
  const ratio = next / zoom;
  const cx = clientX - rect.left;
  const cy = clientY - rect.top;
  viewport.value = clamp({
    x: cx - (cx - x) * ratio,
    y: cy - (cy - y) * ratio,
    zoom: next,
  });
}

function zoomStep(factor: number): void {
  const rect = rootEl.value?.getBoundingClientRect();
  if (!rect) return;
  animated.value = true;
  zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
}

function zoomReset(): void {
  animated.value = true;
  viewport.value = clamp({ x: 0, y: 0, zoom: 1 });
}

function zoomToBox(ids?: string[]): void {
  const rect = rootEl.value?.getBoundingClientRect();
  const pool = ids?.length
    ? ids.map((id) => items.get(id)?.el).filter((el) => !!el)
    : [...items.values()].map((entry) => entry.el);
  const box = boxOf(pool);
  if (!rect || !box) return;
  const w = Math.max(1, box.maxX - box.minX);
  const h = Math.max(1, box.maxY - box.minY);
  const zoom = Math.min(
    ZOOM_MAX,
    Math.max(
      ZOOM_MIN,
      Math.min((rect.width - FIT_PAD * 2) / w, (rect.height - FIT_PAD * 2) / h),
    ),
  );
  animated.value = true;
  viewport.value = clamp({
    x: rect.width / 2 - ((box.minX + box.maxX) / 2) * zoom,
    y: rect.height / 2 - ((box.minY + box.maxY) / 2) * zoom,
    zoom,
  });
}

/* Packs into rows inside the set's current width, so a cluster stays a
   cluster and a spread stays a spread — only the gaps and alignment change. */
function organize(): void {
  const ids = selection.value.length ? selection.value : [...items.keys()];
  const pool = ids.flatMap((id) => {
    const entry = items.get(id);
    return entry ? [entry] : [];
  });
  if (pool.length < 2) return;

  pool.sort(
    (a, b) =>
      a.el.offsetTop - b.el.offsetTop || a.el.offsetLeft - b.el.offsetLeft,
  );
  const box = boxOf(pool.map((entry) => entry.el));
  if (!box) return;

  const rowWidth = Math.max(
    box.maxX - box.minX,
    ...pool.map((entry) => entry.el.offsetWidth),
  );
  let x = box.minX;
  let y = box.minY;
  let rowH = 0;

  for (const { el, move } of pool) {
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    if (x > box.minX && x + w > box.minX + rowWidth) {
      x = box.minX;
      y += rowH + ORGANIZE_GAP;
      rowH = 0;
    }
    move({ x: x - el.offsetLeft, y: y - el.offsetTop });
    x += w + ORGANIZE_GAP;
    rowH = Math.max(rowH, h);
  }
}

const SCROLLABLE = new Set(["auto", "scroll"]);

let wheelOwner: "canvas" | "content" | undefined;
let wheelIdle: ReturnType<typeof setTimeout> | undefined;

function overCanvas(clientX: number, clientY: number): boolean {
  const rect = rootEl.value?.getBoundingClientRect();
  if (!rect) return false;
  return (
    clientX >= rect.left &&
    clientX < rect.right &&
    clientY >= rect.top &&
    clientY < rect.bottom
  );
}

/* Latched for the length of a gesture, the way a browser latches its scroll
   target. Re-deciding per event kills a pan the moment the pointer crosses a
   card, which reads as the canvas jamming rather than as the card taking over. */
function canvasOwnsWheel(event: WheelEvent): boolean {
  if (wheelIdle) clearTimeout(wheelIdle);
  wheelIdle = setTimeout(() => {
    wheelOwner = undefined;
  }, DURATION.snappy);
  // Space stays authoritative mid-gesture, not only at the first event.
  if (spaceHeld.value) wheelOwner = "canvas";
  wheelOwner ??= scrollLockUnder(event) ? "content" : "canvas";
  return wheelOwner === "canvas";
}

/* Ownership ignores scroll position on purpose: a card at the end of its content
   keeps the wheel rather than handing it on, so a pan never starts by surprise.
   Decided per axis, so a horizontally scrolling strip cannot swallow a vertical
   pan it could never have used. Overlay chrome (islands) lives outside the
   canvas root, so the walk also stops at <html> rather than treating the
   viewport shell as a scroller. */
function scrollLockUnder(event: WheelEvent): boolean {
  const vertical = Math.abs(event.deltaY) >= Math.abs(event.deltaX);
  let el = event.target instanceof HTMLElement ? event.target : undefined;
  while (el && el !== rootEl.value && el !== document.documentElement) {
    const overflows = vertical
      ? el.scrollHeight > el.clientHeight
      : el.scrollWidth > el.clientWidth;
    if (overflows) {
      const style = getComputedStyle(el);
      if (SCROLLABLE.has(vertical ? style.overflowY : style.overflowX)) {
        return true;
      }
    }
    el = el.parentElement ?? undefined;
  }
  return false;
}

/* Figma dialect: scroll pans both axes; pinch arrives as ctrl+wheel and zooms
   toward the cursor, as does an intentional cmd+wheel.
   Listens on window because Copilot chrome floats over the plane — a root
   listener never sees a wheel that hit an island, so pan would die there
   while the in-canvas zoom pill kept working. Capture so a stopPropagation
   on overlay chrome cannot hide the gesture; overCanvas keeps a wheel that
   started off the plane from steering it. */
function onWheel(event: WheelEvent): void {
  if (!overCanvas(event.clientX, event.clientY)) return;
  if (event.ctrlKey || event.metaKey) {
    event.preventDefault();
    animated.value = false;
    zoomAt(event.clientX, event.clientY, Math.exp(-event.deltaY * 0.01));
    return;
  }
  if (!canvasOwnsWheel(event)) return;
  event.preventDefault();
  animated.value = false;
  // Line-mode deltas arrive from stepped mouse wheels, never trackpads.
  const unit = event.deltaMode === 1 ? 16 : 1;
  viewport.value = clamp({
    ...viewport.value,
    x: viewport.value.x - event.deltaX * unit,
    y: viewport.value.y - event.deltaY * unit,
  });
}

const WHEEL_LISTEN: AddEventListenerOptions = {
  capture: true,
  passive: false,
};

/* Left-drag now marquees, so panning moves to the two gestures that cannot
   collide with it: middle-drag, and space plus left-drag. */
function onPointerDown(event: PointerEvent): void {
  if (event.button === 1 || (event.button === 0 && spaceHeld.value)) {
    beginPan(event);
    return;
  }
  if (event.button !== 0) return;
  beginMarquee(event);
}

/* Cancelling the compatibility mousedown disarms the browser's middle-click
   autoscroll. Cancelling the pointerdown would disarm the mouse stream itself. */
function onMouseDown(event: MouseEvent): void {
  if (event.button === 1) event.preventDefault();
}

function gesture(
  el: HTMLElement,
  pointerId: number,
  move: (event: PointerEvent) => void,
  end: (cancelled: boolean) => void,
): void {
  capturePointer(el, pointerId);
  const onMove = (ev: PointerEvent): void => {
    if (ev.pointerId === pointerId) move(ev);
  };
  /* Blocking selectstart is what keeps a drag from becoming a text selection.
     Cancelling pointerdown would also do it, but that sets the spec's
     prevent-mouse-event flag, and the Cela cursor tracks mousemove — it would
     freeze for the whole gesture. */
  const onSelectStart = (ev: Event): void => ev.preventDefault();
  /* Listeners sit on window, not on `el`: an item deleted mid-drag takes its own
     listeners with it, and the gesture would never reach its end. */
  const finish =
    (cancelled: boolean) =>
    (ev?: PointerEvent): void => {
      if (ev && ev.pointerId !== pointerId) return;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("keydown", onEsc);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("selectstart", onSelectStart);
      end(cancelled);
    };
  const onUp = finish(false);
  const onCancel = finish(true);
  const onBlur = (): void => finish(true)();
  // Escape aborts mid-gesture; blur and pointercancel are the liveness net that
  // stops a lost pointerup leaving the canvas stuck in a drag forever.
  const onEsc = (ev: KeyboardEvent): void => {
    if (ev.key === "Escape") finish(true)();
  };
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onCancel);
  window.addEventListener("keydown", onEsc);
  window.addEventListener("blur", onBlur);
  window.addEventListener("selectstart", onSelectStart);
}

/* A drag that reaches an edge pulls the viewport along instead of stopping there.
   The frame pans first and reports back the delta the content clamp actually
   allowed, so a gesture already at the end of the world moves nothing. */
function edgePan(onPan: (delta: CanvasPoint) => void): {
  stop: () => void;
  track: (event: PointerEvent) => void;
} {
  let frame: number | undefined;
  let stamp = 0;
  let clientX = 0;
  let clientY = 0;

  // Squared, so grazing the band drifts and burying the pointer in it flies.
  const ramp = (gap: number): number => {
    const depth = Math.min(1, 1 - gap / EDGE_ZONE);
    return depth > 0 ? depth * depth * EDGE_SPEED : 0;
  };

  const step = (now: number): void => {
    frame = undefined;
    const rect = rootEl.value?.getBoundingClientRect();
    if (!rect) return;
    const vx = ramp(clientX - rect.left) - ramp(rect.right - clientX);
    const vy = ramp(clientY - rect.top) - ramp(rect.bottom - clientY);
    if (!vx && !vy) return;
    const seconds = Math.min((now - stamp) / 1000, EDGE_FRAME_CAP);
    stamp = now;
    const from = viewport.value;
    const next = clamp({
      ...from,
      x: from.x + vx * seconds,
      y: from.y + vy * seconds,
    });
    viewport.value = next;
    onPan({ x: next.x - from.x, y: next.y - from.y });
    frame = requestAnimationFrame(step);
  };

  return {
    stop: () => {
      if (frame) cancelAnimationFrame(frame);
      frame = undefined;
    },
    track: (event) => {
      clientX = event.clientX;
      clientY = event.clientY;
      if (frame) return;
      stamp = performance.now();
      frame = requestAnimationFrame(step);
    },
  };
}

function beginPan(event: PointerEvent): void {
  const el = event.currentTarget as HTMLElement;
  animated.value = false;
  panning.value = true;
  let lastX = event.clientX;
  let lastY = event.clientY;

  gesture(
    el,
    event.pointerId,
    (ev) => {
      viewport.value = clamp({
        ...viewport.value,
        x: viewport.value.x + ev.clientX - lastX,
        y: viewport.value.y + ev.clientY - lastY,
      });
      lastX = ev.clientX;
      lastY = ev.clientY;
    },
    () => {
      panning.value = false;
    },
  );
}

function beginMarquee(event: PointerEvent): void {
  const el = event.currentTarget as HTMLElement;
  const anchor = planePoint(event.clientX, event.clientY);
  const base = event.shiftKey ? [...selection.value] : [];
  const before = [...selection.value];
  let moved = false;
  let lastX = event.clientX;
  let lastY = event.clientY;
  selecting.value = true;
  animated.value = false;

  /* Re-read from the pointer rather than accumulated, so a panned frame grows the
     rectangle by exactly what a pointer move of the same distance would. */
  const sweep = (): void => {
    const now = planePoint(lastX, lastY);
    const next = [...base, ...hits(anchor, now)];
    marquee.value = marqueeRect(anchor, now);
    raise(next);
    setSelection(next);
  };

  const pan = edgePan(sweep);

  gesture(
    el,
    event.pointerId,
    (ev) => {
      moved ||=
        Math.hypot(ev.clientX - event.clientX, ev.clientY - event.clientY) >
        MARQUEE_SLOP;
      if (!moved) return;
      lastX = ev.clientX;
      lastY = ev.clientY;
      pan.track(ev);
      sweep();
    },
    (cancelled) => {
      pan.stop();
      selecting.value = false;
      marquee.value = undefined;
      if (cancelled) setSelection(before);
      // A press that never travelled is a click on empty space, which clears.
      else if (!moved) setSelection(base);
    },
  );
}

function beginItemDrag(id: string, event: PointerEvent): void {
  if (event.shiftKey) {
    if (isSelected(id)) {
      setSelection(selection.value.filter((s) => s !== id));
    } else {
      const next = [...selection.value, id];
      raise(next);
      setSelection(next);
    }
    return;
  }
  // Depth first, so a press never paints an unfocus before the card is on top.
  raise(isSelected(id) ? selection.value : [id]);
  // Dragging outside the selection replaces it, so the drag always moves a set
  // the user can see. The dragged item is therefore always inside `selection`.
  if (!isSelected(id)) setSelection([id]);

  const el = event.currentTarget as HTMLElement;
  animated.value = false;
  dragging.value = true;
  let lastX = event.clientX;
  let lastY = event.clientY;

  // Broadcast from here, never from the item, so the dragged card cannot apply
  // the same delta twice.
  const shift = (delta: CanvasPoint): void => {
    for (const sel of selection.value) items.get(sel)?.move(delta);
  };
  /* A panned frame slides the world under a still pointer, so the cards travel
     the opposite way to stay under it. */
  const pan = edgePan(({ x, y }) => {
    const { zoom } = viewport.value;
    shift({ x: -x / zoom, y: -y / zoom });
  });

  gesture(
    el,
    event.pointerId,
    (ev) => {
      const { zoom } = viewport.value;
      shift({
        x: (ev.clientX - lastX) / zoom,
        y: (ev.clientY - lastY) / zoom,
      });
      lastX = ev.clientX;
      lastY = ev.clientY;
      pan.track(ev);
    },
    () => {
      pan.stop();
      dragging.value = false;
    },
  );
}

// Width only: height is the content's business, since the canvas never runs out.
function beginItemResize(id: string, event: PointerEvent): void {
  const entry = items.get(id);
  if (event.button !== 0 || !entry) return;
  raise([id]);
  if (!isSelected(id)) setSelection([id]);

  const anchor = planePoint(event.clientX, event.clientY);
  const start = entry.el.offsetWidth;

  gesture(
    event.currentTarget as HTMLElement,
    event.pointerId,
    (ev) => {
      /* Measured from the plane anchor rather than accumulated per move: a zoom
         mid-resize stays true, and clamping leaves no dead zone on the way back. */
      entry.resize(start + planePoint(ev.clientX, ev.clientY).x - anchor.x);
    },
    (cancelled) => {
      if (cancelled) entry.resize(start);
    },
  );
}

function onContextMenu(event: MouseEvent): void {
  event.preventDefault();
  const targetId = [...items].find(([, entry]) =>
    entry.el.contains(event.target as Node),
  )?.[0];
  if (targetId && !isSelected(targetId)) {
    raise([targetId]);
    setSelection([targetId]);
  }
  emit("menu", {
    clientX: event.clientX,
    clientY: event.clientY,
    plane: planePoint(event.clientX, event.clientY),
    targetId,
  });
}

useShortcuts(
  {
    Space: {
      hold: true,
      label: "Pan the canvas",
      run: (_event, phase) => {
        spaceHeld.value = phase === Phase.Down;
      },
    },
  },
  { group: "Canvas", layer: Layer.Surface },
);

useShortcuts(
  {
    Escape: () => setSelection([]),
    "Mod+A": {
      label: "Select all",
      run: () => setSelection([...items.keys()]),
    },
  },
  // Hover-scoped so the canvas never steals select-all from the rest of the app.
  { group: "Canvas", layer: Layer.Surface, when: hovered },
);

onMounted(() => {
  viewport.value = clamp(viewport.value);
  window.addEventListener("wheel", onWheel, WHEEL_LISTEN);
});

onBeforeUnmount(() => {
  window.removeEventListener("wheel", onWheel, WHEEL_LISTEN);
  if (wheelIdle) clearTimeout(wheelIdle);
  selecting.value = false;
});

const mode = computed(() => {
  if (panning.value) return "panning";
  if (spaceHeld.value) return "pan";
  return "select";
});

const percent = computed(() => `${Math.round(viewport.value.zoom * 100)}%`);

const planeStyle = computed(() => ({
  transform: `translate(${viewport.value.x}px, ${viewport.value.y}px) scale(${viewport.value.zoom})`,
}));

const GRID_GAP = 20;

/* The grid tiles the viewport instead of a sized box, so dots never run out:
   the layer overscans by a tile and carries only the pan remainder. */
const gridStyle = computed(() => {
  const { x, y, zoom } = viewport.value;
  // Halving or doubling the plane gap holds the on-screen gap near GRID_GAP, so
  // dots neither mush together at 0.25x nor thin out at 3.5x.
  const tile = GRID_GAP * zoom * 2 ** Math.round(-Math.log2(zoom));
  const phase = (pan: number): string => `${((pan % tile) + tile) % tile}px`;
  return {
    "--grid-tile": `${tile}px`,
    "--grid-x": phase(x),
    "--grid-y": phase(y),
  };
});

defineExpose({
  clearSelection: () => setSelection([]),
  organize,
  // @menu already carries plane coords; a consumer placing something on any other
  // gesture (double-click, paste, drop) has no other way to reach them.
  planePoint,
  selectAll: () => setSelection([...items.keys()]),
  zoomToFit: () => zoomToBox(),
  zoomToSelection: () => zoomToBox(selection.value),
});
</script>

<template>
  <div
    ref="rootEl"
    :data-marquee="selecting"
    :data-mode="mode"
    class="canvas"
    @contextmenu="onContextMenu"
    @mousedown="onMouseDown"
    @pointerdown="onPointerDown"
    @pointerenter="hovered = true"
    @pointerleave="hovered = false"
  >
    <div :style="gridStyle" aria-hidden="true" class="canvas-grid" />

    <div
      ref="planeEl"
      :data-animated="animated"
      :style="planeStyle"
      class="canvas-plane"
      @transitionend="animated = false"
    >
      <slot />
    </div>

    <CanvasSelection :rect="marquee" />

    <!-- Chrome, not background: without this the press bubbles to the root, a
         marquee starts, and pointer capture eats the button's click. -->
    <Surface
      class="canvas-zoom"
      pad="none"
      shape="pill"
      variant="raised"
      @pointerdown.stop
    >
      <IconButton
        :icon="Minus"
        label="Zoom out"
        size="xs"
        @click="zoomStep(1 / ZOOM_STEP)"
      />
      <button
        class="typo-mono-pico text-muted min-w-11 cursor-pointer text-center"
        type="button"
        @click="zoomReset"
      >
        {{ percent }}
      </button>
      <IconButton
        :icon="Plus"
        label="Zoom in"
        size="xs"
        @click="zoomStep(ZOOM_STEP)"
      />
    </Surface>
  </div>
</template>

<style scoped>
.canvas {
  @apply bg-sunken relative isolate size-full touch-none overflow-hidden;

  &[data-mode="pan"] {
    @apply cursor-grab;
  }
  &[data-mode="panning"] {
    @apply cursor-grabbing;
  }

  /* Suppressing selection on the whole subtree is what keeps a marquee from
     turning into a text drag inside the cards it sweeps over. */
  &[data-marquee="true"] {
    @apply select-none;
  }
}

/* One tile of overscan on every side absorbs the shift, so a pan moves only a
   transform and never repaints the gradient. */
.canvas-grid {
  @apply pointer-events-none absolute;

  top: calc(-1 * var(--grid-tile));
  left: calc(-1 * var(--grid-tile));
  width: calc(100% + 2 * var(--grid-tile));
  height: calc(100% + 2 * var(--grid-tile));
  background-image: radial-gradient(
    circle,
    color-mix(in srgb, var(--color-base-content) 18%, transparent) 1px,
    transparent 1px
  );
  background-size: var(--grid-tile) var(--grid-tile);

  /* The gradient centres its dot in the tile, so half a tile of offset lands one
     on the plane origin — every second dot then survives a gap doubling. */
  background-position: calc(var(--grid-tile) / 2) calc(var(--grid-tile) / 2);
  transform: translate(var(--grid-x), var(--grid-y));
  will-change: transform;
}

.canvas-plane {
  @apply absolute top-0 left-0 origin-top-left;

  &[data-animated="true"] {
    transition: transform var(--duration-fast) var(--ease-out);
  }
}

.canvas-zoom {
  @apply absolute right-3 bottom-3 z-10 flex items-center gap-0.5 px-1 py-0.5;

  transition: opacity var(--duration-fast) var(--ease-out);
}

/* Sealed inside the layout's z-10 content layer, the pill can never outrank the
   cursor, so it steps aside for the drag instead of fighting over depth. */
.canvas[data-marquee="true"] .canvas-zoom {
  @apply pointer-events-none opacity-0;
}

@media (prefers-reduced-motion: reduce) {
  .canvas-plane[data-animated="true"] {
    transition: none;
  }
}
</style>
