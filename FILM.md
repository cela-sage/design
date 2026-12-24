# Drawing a film

How to draw a scene of your own with Ink's liquid engine, `@cela/design/film`. For when a film is the right thing, see [Film](./COMPONENTS.md#film); for how it should feel, see [Scenes](./README.md#scenes). The engine needs no Vue. A film plays at its own pace; for ink that answers a press, see [Flow](./COMPONENTS.md#flow).

- [A whole film](#a-whole-film)
- [The sheet](#the-sheet), [ink](#ink), [shapes](#shapes), [moves](#moves), [time](#time), [faces and type](#faces-and-type)
- [The feel](#the-feel): the springs Ink uses
- [When it looks wrong](#when-it-looks-wrong)

## A whole film

Two drops fall, join and become a pear. It plays in Storybook under Motion, A film of your own, and its code is [.storybook/motion/pear.ts](./.storybook/motion/pear.ts). `firstRun`, in [film/first-run](./film/first-run), is the large one.

```ts
export const pear = (root: HTMLElement): Film => {
  const stage = openStage(root, 0.5);
  const real = standIn(root, "pear");
  const { width: size, x, y } = boxOf(root.querySelector('[data-film="pear"]') ?? undefined, stage);
  const shape = scaled(fromPath(PEAR, { cx: 16, cy: 16, unit: 1 }), size / 32);
  const drop = size * 0.24;
  const pooled = BEAT.first + FALL;
  const hit = { angle: -Math.PI / 2, at: BEAT.second + FALL, force: 0.17 };

  const render = (now: number): void => {
    const inks: Ink[] = [];
    for (const start of [BEAT.first, BEAT.second]) {
      const fall = share(now, start, FALL);
      if (fall <= 0 || fall >= 1) continue;
      const height = mix(-2 * drop, y, fall ** 2);
      inks.push({ angle: Math.PI / 2, goo: 48, shape: circle(drop), stretch: 1 + 0.4 * fall, x, y: height });
    }
    if (now >= pooled) {
      const pool = circle(Math.hypot(drop, drop * Ease.out(share(now, hit.at - 0.05, 0.22))));
      const formed = spring(now - BEAT.form, { damping: 0.5, hz: 2.4 });
      inks.push({ goo: 48, shape: rippled(blend(pool, shape, formed), [hit], now), x, y });
    }
    stage.pool(inks);
    const isOver = now >= BEAT.end;
    show(stage.svg, isOver ? 0 : 1);
    real(isOver);
  };
  return { length: BEAT.end, render };
};
```

```vue
<Film :make="pear">
  <svg data-film="pear" viewBox="0 0 32 32"><path :d="PEAR" /></svg>
  <Kinetic :at="1.2" tag="h1" text="One pear, from two drops." />
</Film>
```

Five things in it are true of every film:

1. **The slot is the finished screen.** Read where things stand from it, with `boxOf`, and end exactly there.
2. **Measure in `make`, draw in `render`.** `make` runs again when the film changes size.
3. **`render` is a picture of one moment.** It keeps nothing from the frame before, so it can be scrubbed, played again and rendered for a video. Work out a place from `now`; never add to it.
4. **Everything liquid goes to `stage.pool` in one call a frame.** What is in the same call can join.
5. **At `length` the film is gone** and the real thing shows. With `prefers-reduced-motion` that last moment is the only one drawn.

`Film` is two things: the component, from `@cela/design`, and the type `{ length, render }`, from `@cela/design/film`.

## The sheet

`openStage(root, unit = 1)` lays an SVG over `root`. `width` and `height` are its size in units, and `x` and `y` run from its top left.

- `unit` is how many pixels of the screen one unit covers. What stands alone is drawn exactly as it is. Where things come close enough to join, the ink is measured every 4 units, so a smaller unit draws finer edges there and costs more: 0.5 is four times the work of 1. Use 1 for drops and pools, and 0.5 for a drawing with small parts.
- To design at one size, pass the scale instead: `firstRun` opens its sheet at `Math.min(root.offsetWidth / 1440, root.offsetHeight / 900)` and draws every film as if the window were that large.
- Layers, from back to front: `back`, the ink, `cast` for faces, `front` for type. `draw(layer, "path", { … })` adds to one, `place` moves it, `show` fades it and takes it out of the page at 0. `defs` holds clips; name them after `stage.uid`.
- `boxOf(node, stage)` is where something on the page stands on the sheet: its size, and its middle as `x` and `y`.
- `standIn(root, name)` returns a switch for what is marked `data-film="<name>"`: false keeps it out of sight, true shows it.
- Ink is drawn in `var(--ink)`. Set `--ink` on the film to pour in the fill of what it starts from, such as `var(--invert)`.

## Ink

`stage.pool(inks)` takes two kinds:

| Kind | What it is | Fields |
| --- | --- | --- |
| Body | A drop, a pool, a thing | `shape`, and `x` and `y` of its middle. `goo` (20) is how close another must come to join it; where two meet, the smaller counts. `stretch` pulls it long along `angle` and keeps its area: 1 is at rest, 1.4 is fast. `turn` turns the shape itself. |
| Stream | A run between two points | `from` and `to`, each `[x, y, radius]`. Streams meet end to end with no bulge, and a drop joins one at 14. |

Angles are in radians, from the right and clockwise, so `Math.PI / 2` is down.

## Shapes

A shape is its radius at each of 144 angles round its middle. That is what lets any two blend, and it sets the one limit: **every point of the edge must be in a straight line of sight from the middle.** A pear, a leaf and a pot are. A cup with a hole in its handle is not, and a pan with a long handle comes out bent: draw the pan as a body and its handle as a stream from it.

| | |
| --- | --- |
| `circle(radius)` | A drop. |
| `fromPath(d, { cx, cy, unit })` | Any closed path, seen from `cx cy` in its own units. `unit` is how many of those make one unit of the shape, so a path drawn 1000 wide and wanted 200 wide takes 5. |
| `scaled(shape, by)` | The same shape, larger or smaller. |
| `blend(from, to, share)` | Between two. A `share` from a `spring` runs past 1 and back, which is what makes a drop settle into what it becomes. |
| `rippled(shape, knocks, now)` | The shape still ringing from each `{ angle, at, force }`: where it was hit, when, and how hard. A letter hits at 0.07 and a folder at 0.17. |

## Moves

Each is made once and then run every frame with `now` and the frame's `inks`, which it adds to.

- `drop({ at, from, goo, leave, out, outTime, size, time, to })` returns that run. It wells up at `from` and flows to `to`, or swells in place without `from`, and leaves at `out`. `size` is its width.
- `pour(stage.back, { radius, route, start, time, tip })` returns `{ land, run }`. It runs along a `route` and lands at `land`, as a drop with a radius of `tip` behind a stream with a radius of `radius`. It leaves nothing: from `land` on, put a body there. Its thread and its tail are in units, so they are thinner on a finer sheet.
- `leap({ from, radius, start, to })` returns `{ at, run }`. It jumps, long while it is fast, with a tail behind it. `radius` is a function of `now`, so it can shrink on the way.
- `route(points, bend)` is a line through points with round corners.

## Time

- `share(now, at, length)` is how far through a move is, from 0 to 1. `mix(from, to, share)` is the place that gives.
- `Ease.out`, `Ease.inOut` and `Ease.in` are the tokens' curves. What falls into ink takes `Ease.in`, or the share squared.
- `spring(elapsed, { damping, hz })` goes from 0 to 1, past it and back. `ring(elapsed, { decay, hz })` swings round 0 and dies out: use it for a push.

## Faces and type

- `actor(stage.cast, who)` is an agent's face. `act({ size, x, y, … })` draws it each frame, `size` units wide. `form` takes it from a drop (0) to its own silhouette (1), `color` from ink to its colour, `open` opens its eyes, and `waking(elapsed)` gives all three for a drop that has just landed. `silhouette` is its shape, in the 32 units a face is drawn on.
- A pose is in degrees: `yaw` above 0 looks right, `pitch` above 0 looks up. `glance([[at, yaw, pitch], …], now)` looks from one place to the next, `hop(elapsed, height)` jumps that many of the 32 units, and `blink(now, at)` is a `lid`.
- `folder(layer, name, uid)` is a folder that can `fill` with ink, and `folderShape()` its shape once it is ink.
- `setLine(layer, text, { cx, size })` sets a line round `cx`, each glyph a node to `place` and `show`. `readLine(node, stage)` is where the page set the glyphs of its own line, so the drawn one can land on it.

## The feel

| What moves | Spring |
| --- | --- |
| A drop becomes what it is | `damping: 0.5, hz: 2.4` |
| Eyes open | `damping: 0.55, hz: 3.4` |
| A thing drops in and hangs | `damping: 0.62, hz: 1.7` |
| A drop opens into a button | `damping: 0.7, hz: 2.6` |
| A pool leaps | `damping: 0.78, hz: 1.75` |
| Large type rises | `damping: 0.82, hz: 1.9` |

- A fall takes 0.44 s and starts 0.03 to 0.09 s after the one before it.
- What falls in makes the pool larger. Add areas, not widths: two drops of 10 make one of `Math.hypot(10, 10)`.
- A pool gathers for about 0.2 s before it leaps.

## When it looks wrong

| You see | It is |
| --- | --- |
| Lumpy edges where small things join | The sheet is too coarse. Open it at 0.5. |
| Neighbours that melt together | Their `goo` is too large for the gap between them. |
| A handle or a stalk that bends or fills in | It is out of sight from the middle. Make it a stream. |
| White type that vanishes as ink passes | Both are `ink`. Keep them from crossing. |
| A jump as the film ends | The last frame is not where the real thing stands. Read it with `boxOf`. |

To look at one moment, show the film with `clock="frame"` and move `now`.
