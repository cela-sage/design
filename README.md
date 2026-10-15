# @cela/design

The components, directives and tokens Cela, the Mode sidecar, Sage and the extension share.
This repository is `cela-sage/design`. Every consumer installs `github:cela-sage/design`.

This file is the contract. It is frozen for the v6 build: names here do not change
without the build lead saying so.

## Public exports

```ts
import {
  // components
  Avatar, Canvas, CanvasItem, CanvasSelection, Chip, ContextMenu, Island, Kbd,
  Popover, Segmented, StateMessage, Surface, Textarea, TextInput, ThemeToggle, Toast,
  // the install, and the directives it registers
  CelaDesign,
  vFade, vFlip, vIslandPop, vLiquidGlass, vPress, vReveal, vScrollReveal, vTweenCount,
  // canvas contract
  CANVAS, capturePointer,
  // keys, for a surface that cannot mount Kbd and for a tip's aria-label
  keycaps, tipText,
} from "@cela/design";

import type {
  CanvasContext, CanvasEntry, CanvasMenuEvent, CanvasPoint, CanvasRect, CanvasViewport,
  SurfacePad, SurfaceResponsive, SurfaceShape, SurfaceTone, SurfaceVariant,
} from "@cela/design";
```

One stylesheet entry point, imported once by the app:

```ts
// nuxt.config.ts
css: ["@cela/design/css"]
```

An app without Tailwind takes the palette alone, as plain custom properties and the `typo-*` classes:

```ts
css: ["@cela/design/css/palette"]
```

## Component surfaces

| Export | Props | Models / events |
|---|---|---|
| `Surface` | `as? interactive? pad? responsive? shape? tone? variant?` | — |
| `Island` | `Surface`'s, plus its own dismiss behaviour | `v-model:open` |
| `Canvas` | — | `v-model:viewport`, `v-model:selection`, `v-model:selecting`, `@menu`; exposes `planePoint` `organize` `selectAll` `clearSelection` `zoomToFit` `zoomToSelection` |
| `CanvasItem` | `id` and the sizing props | `v-model:position`, `v-model:width` |
| `CanvasSelection` | `rect?` | — |
| `ContextMenu` | `label? width?` | exposes `openAt`, `close` |
| `Popover` | anchor and placement props | exposes `open`, `close`, `toggle` |
| `Chip` | `selected? size? disabled?` | — |
| `Avatar` | `initials src? size? variant? interactive?` | — |
| `Kbd` | `keys` `label?` `tone?` (`default`, `inverse`) | — |
| `Segmented` | `options` — `{ label, value, icon?, hint?, count? }[]`, generic over the value | `v-model` (required) |
| `StateMessage` | `kind?` (`empty` default, `loading`, `error`) `align?` (`start` default, `center`) | default slot for the sentence, `#action` for one follow-up control |
| `Textarea` | `variant?` (`field` default, `bare`) `autoFit?` `rows? placeholder? disabled? readonly?` | `v-model` |
| `TextInput` | `variant?` (`field` default, `bare`) `type?` (`text` default, `search`) `placeholder? disabled? readonly?` | `v-model` |
| `Toast` | `variant?` — `neutral` (default) `success` `warning` `destructive` | — |
| `ThemeToggle` | — | writes `data-theme` on `<html>` |

`Surface` variants: `banner card canvas divided flat glass glass-liquid invisible raised section sunken`.
Pads: `xs sm md lg none`. Shapes: `island pill`. Tones: `neutral primary success warning error info`.

`Segmented` was moved out of Cela whole rather than rebuilt — it carries no DaisyUI, so it
travelled intact with its animated highlight pill and its `role="radiogroup"` / `role="radio"` /
`aria-checked` semantics. It does **not** implement roving tabindex, so every option is a tab
stop; correct ARIA would move focus with the arrow keys instead. Left as it was rather than
changed during an integration, because fixing it alters tab order at Cela's two call sites.

`Textarea` and `TextInput` are **not** ports of Cela's `ui/textarea.vue` and `ui/text-input.vue`, which `@apply`s DaisyUI's `textarea`
, which `@apply` DaisyUI's `textarea` and `input` classes that do not exist here. Both are
rebuilt on the package's own tokens, so each has a Cela twin that keeps its own look. `autoFit`
is opt-in rather than always-on: a box that silently resizes is the surprising behaviour. `bare`
drops the chrome for a parent that is already the field surface. Neither carries an `error`
state — add one when something needs it.

**A name in both trees resolves to the app's own file**, because both `nuxt.config.ts` files give
`~/components` a higher `priority` than this package. Without that, adding a component here
silently reskins every call site already using the tag. `textarea` and `text-input` are the only
names that currently live in both.

`StateMessage` is the one way to say a pane is empty, still loading or failed: one or two short
sentences in sentence case, ending in a full stop, or in an ellipsis while loading. Loading sweeps with
`shimmer` and sets `aria-busy`, and it fades in only after `--duration-fast`, so a read that lands
sooner never flashes it; an error is `role="alert"`, so it is announced.

Every interactive component shows the `focus-ring` utility on `:focus-visible`, and an app's
own controls `@apply focus-ring` rather than drawing their own.

`Kbd` is the one way to show a key. `keys` is space-separated, one keycap per token: `cmd`,
`shift`, `opt`/`alt`, `ctrl`, `enter`, `escape`, `tab`, the arrows `up` `down` `left` `right`,
`backspace` and `delete` become their glyphs, and anything else shows as typed, so
`<Kbd keys="cmd shift Z" />` is ⌘ ⇧ Z and `<Kbd keys="esc" label="cancel" />` adds the action
after the caps. `inverse` is for an ink or primary ground, such as a primary button or a banner.
Where a component cannot mount, as in Monaco's hover, `keycaps("cmd K")` gives the glyphs to wrap
in bare `<kbd>` elements, styled with `@apply kbd-cap`.

`Toast` defaults to `neutral` — a pill on ink with no status dot. Most v6 toasts acknowledge
that a request left the app ("Asked Claude to send explainer.md") while the outcome arrives turns
later, so a status colour would assert something nobody knows yet. Reach for `success`,
`warning` or `destructive` only when the outcome is actually in hand.

`Canvas` exposes `planePoint(clientX, clientY)` because it owns the viewport transform and is the
only thing that can undo it. `@menu` carries plane coordinates already; any *other* gesture that
places something — double-click, paste, drop — converts through this instead of getting its own
emit. Call it from a pointer handler, where the canvas is mounted: it falls back to the plane
origin if it cannot measure itself.

`Canvas` writes `selecting` while a marquee runs and never reads it. The package holds no state
for it: Cela binds `v-model:selecting="cursor.selecting"` so its custom cursor steps aside, and
the sidecar binds nothing.

## Tokens

Two spellings, one palette. Nothing here was renamed and nothing here may be.

- **Bare custom properties** — `--ink --raised --canvas --sunken --muted --subtle --border
  --border-strong --primary --primary-soft --accent --success --warning --error --info`
  and the `--shadow-* --glass-* --radius-* --duration-* --ease-*` families. This is the
  vocabulary the sidecar and the v6 mock are written in.
- **Tailwind utilities** — `bg-raised`, `text-muted`, `border-border`, `shadow-sm`. This is
  the vocabulary Cela's components are written in. They compile against `--color-raised`,
  `--color-muted` and friends.

`css/theme.css` aliases the second onto the first (`--color-raised: var(--raised)`), so both
spellings resolve to one value and a theme switch moves both at once. Themes are stamped as
`data-theme="light"` / `"dark"` on `<html>`; the sidecar's artifact frame copies that stamp
into the iframe, which is why those two exact strings are load-bearing.

## Directives

Install the package once per app, in a Nuxt plugin. It registers every directive under its
`v-` name, starts the tooltip listener, and its `GlobalDirectives` types come with the import,
so the app keeps no declaration file of its own (one would clash with the package's):

```ts
import { CelaDesign } from "@cela/design";

export default defineNuxtPlugin((nuxt) => {
  nuxt.vueApp.use(CelaDesign);
});
```

Registering directives one by one with `nuxt.vueApp.directive("press", vPress)` still works and
is deprecated: a directive added later never reaches that app.

`v-liquid-glass` reads `--glass-refraction-*` through `getComputedStyle`, so a call site
retunes the rim with a plain CSS override rather than a prop.

## Tooltips

`data-tip="Comment on anything · {cmd K}"` on any control. The text names the action's outcome in
sentence case, then ` · ` and its shortcut when it has one, with no closing full stop. A shortcut
goes in braces in `Kbd`'s `keys` syntax and shows as inverse keycaps, and text may follow it, as
in `"Back · {esc}"` or `"Comment on anything · {cmd K} or hold {C}"`. The install draws every
tip as one popover in the browser's top layer that follows its control, so no container, frame,
clipping or stacking context covers it, and without the install a tip falls back to plain text in
the control's `::after`. `tipText(tip)` gives the same tip as plain glyphs for an `aria-label`. The
first tip waits `--duration-tip-delay`; once one has shown, the next along the row opens at
once. `data-tip-side` (`top`, `bottom`) and `data-tip-align` (`start`, `center`, `end`) place
it, and when neither is set the install opens it away from the nearest viewport edge.

## Motion

`MOTION_DURATION` is the whole `--duration-*` ladder and `EASE_CSS` the `--ease-*` curves as
strings `element.animate` takes, both generated from the CSS by `pnpm gen:motion`. A timing
with a token never appears as a number. `shimmer` sweeps a line that is still working and
`breathe` marks something running or listening; both calm down under reduced motion.

## Swift

`CelaDesign` gives a SwiftUI app the same palette, motion, radii and type as `Palette`,
`Motion`, `Radius` and `Typo`, with every color switching between light and dark on its own.
`swift/CelaDesign/Tokens.gen.swift` is generated from `css/palette.css` and `css/animation.css`,
so edit the CSS and run `pnpm gen:swift`, never the Swift. `Package.swift` sits at the package
root rather than under `swift/` so a SwiftPM client can depend on this folder, or on the repo
it's published to, the same way a JS client does. Sage points at its installed copy:

```swift
.package(path: "../../node_modules/@cela/design")
```

## Publishing

Push `main`. Consumers pick it up with `pnpm update @cela/design`.

## Claude Design

The [Cela Design](https://claude.ai/design/p/ceef061d-4b30-4fe5-9778-3d746fc37972) project gets
this package's compiled stylesheet and fonts through the `/design-sync` skill. It gets no components,
because Claude Design renders React. The design agent builds plain React styled with the classes
`.design-sync/conventions.md` names, and `.design-sync/tailwind.css` is the full list of classes it
can use. A class that gets a new look or a new name changes in both files. `.design-sync/NOTES.md`
says how to re-run the sync.

## House rules for this package

- **Components import each other explicitly.** A library cannot rely on its consumer's
  auto-import config, so `surface.vue` really does `import ResponsiveBox from "./responsive-box.vue"`.
  That is not a violation of Cela's no-redundant-auto-import rule — these files no longer live
  in Cela's `app/`, where the rule applies. Do not "fix" them.
- **Cela reaches the same components through auto-import.** `nuxt.config.ts` registers
  `node_modules/@cela/design/components` under the `Ui` prefix, so every existing `<UiSurface>` call site
  in Cela is untouched. Cela code keeps writing the tag; sidecar code writes the named import.
- Styling lives in CSS. Script derives state, the template stamps `data-*`, the scoped block
  `@apply`s against it.
