# Cela: read this before designing

Cela is a calm, warm-paper product UI: a warm off-white canvas, white raised cards with hairline borders and soft warm shadows, one violet primary, Plus Jakarta Sans with tight negative tracking on headings and DM Mono for metadata. The dark theme is near-black with a lavender primary.

**This project ships CSS only.** Cela's real components are Vue, so `window.CelaDesign` is empty and the generated "Loading" and "Components" sections below do not apply. Build every element as plain React markup styled with the classes listed here, and ignore the generated token categories further down.

## Setup

- Link `styles.css` once. It carries the tokens, both fonts and every class below, for light and dark.
- The theme follows the OS. Force one with `data-theme="light"` or `"dark"` on `<html>`. Never hard-code a colour, because every colour is a token that flips with the theme.
- Text with no class renders at the 17px reading size. App UI text always takes a `typo-*` class (`typo-body` is 13px).
- `<p>` is `display: inline` here so it hugs its glyphs. Use `<div>` for boxes and for flex or grid children.

## Styling idiom

Tailwind class names, compiled ahead of time: only the families below exist, and arbitrary values such as `w-[340px]` or `bg-[#fff]` do not. For a one-off value use `style={{ width: 340 }}` with `var(--*)` tokens.

| Family | Classes |
|---|---|
| Colour (`bg-`, `text-`, `border-`, `ring-`, `divide-`, `from-`/`via-`/`to-`) | `canvas` (page), `raised` (cards), `sunken` (wells, fields), `fg`, `muted`, `subtle`, `border`, `border-strong`, `primary`, `primary-soft`, `primary-content`, `secondary`, `accent`, `info` `success` `warning` `error` and their `-soft`. `hover:` and `group-hover:` work on bg, text and border. `bg-`, `border-` and `ring-` take `/5` to `/50` on `fg`, `primary` and the statuses |
| Type | `typo-display` 28, `typo-heading-xl` 24, `typo-heading-lg` 18, `typo-title` 17, `typo-heading` 15, `typo-subheading` 14, `typo-body-lg` 15, `typo-body-md` 14, `typo-body` 13, `typo-body-medium`, `typo-body-strong`, `typo-caption` 12, `typo-caption-strong`, `typo-meta` 11, `typo-meta-strong`, `typo-eyebrow` (11, caps), `typo-mono-meta` (DM Mono 11), `typo-mono-micro` |
| Surfaces | `surface-card` (raised, border, small shadow, `rounded-2xl`), `surface-flat` (border, no shadow), `surface-raised` (large shadow, for floating panels), `surface-sunken`, `surface-canvas`, `surface-glass`, `surface-glass-liquid`, `surface-divided`, `surface-banner` with `data-surface-tone="error\|info\|primary\|success\|warning"` |
| Radius, shadow | `rounded-field` 10px, `rounded-box` 12px, `rounded-xl`, `rounded-2xl` (cards, fields), `rounded-3xl` (islands), `rounded-full` (chips, pills), `shadow-sm` `shadow-md` `shadow-lg` (warm tinted) |
| Layout | `flex`, `grid`, `gap-*`, `p-*` and `m-*` up to 24, `w-*` `h-*` `size-*` up to 96, `grid-cols-1` to `12`, `absolute` `relative` `inset-0`, `z-*`, `truncate`, `line-clamp-*`. `sm:` `md:` `lg:` `xl:` only on `hidden` `block` `flex` `grid` `flex-row` `flex-col` `grid-cols-1` to `4` |
| Buttons, badges | `btn` with `btn-primary` (violet gradient pill), `btn-secondary`, `btn-outline`, `btn-ghost` or `btn-error`, sized `btn-xs` or `btn-sm`. `badge` with `badge-primary`, `-success`, `-warning`, `-error`, `-info` or `-neutral` |
| State | `shimmer` (a line still loading, its text sweeps), `breathe` (a live dot), `focus-visible:focus-ring` (violet 2px ring), `data-tip="Label"` on any control (tooltip below it), `cela-spotlight` (two pulses saying "look here") |

## Component vocabulary

Cela's code has these components. Draw them with these classes so a design maps back onto the code.

- **Button**: the `btn` classes above, `btn-sm` by default and `btn-xs` in a dense bar. `btn-primary` is the one main action, `btn-secondary` the ink pill for a confirm inside a card, `btn-outline` for the rest, `btn-ghost` for a quiet one, and an outline or ghost reject takes `text-error`.
- **Badge**: the `badge` classes above, a static label that never acts.
- **Chip**: `rounded-full border typo-meta-strong px-2.5 py-1`. Off is `border-border bg-raised text-muted`, on is `border-primary bg-primary-soft text-primary`.
- **IconButton**: a lucide icon, ghost `rounded-lg p-1.5 text-muted hover:bg-canvas hover:text-fg`, filled `bg-primary text-primary-content`. A toggle that is on takes `bg-sunken text-fg`, or `bg-primary text-primary-content` when it arms a mode.
- **Segmented**: `inline-flex rounded-full p-0.5 bg-sunken border border-border`. Options are `h-8 px-3 rounded-full typo-caption-strong text-muted`, and the active one sits on a `bg-raised shadow-sm rounded-full` pill.
- **TextInput, Textarea**: `typo-body bg-sunken border border-border rounded-2xl px-3 py-2`, placeholder `text-subtle`.
- **Popover, ContextMenu**: `bg-raised border border-border rounded-xl shadow-lg`, the menu `p-1 flex flex-col gap-0.5`. **MenuItem**: `typo-body rounded-2xl px-2 py-1.5 text-muted hover:bg-primary-soft hover:text-fg`.
- **Toast**: neutral is a dark pill `bg-fg text-canvas rounded-full px-3.5 py-2 shadow-lg`. Status toasts are `rounded-xl px-4 py-3 typo-body-medium` on `bg-success-soft` (or warning, error) with a `size-2 rounded-full` dot.
- **StateMessage**: one or two short sentences in `typo-body`: `text-muted` when empty, `shimmer` while loading, `text-error` on failure.
- **Avatar**: `rounded-full border font-bold` initials at `size-8`, `bg-sunken text-muted border-border-strong`, `bg-primary text-primary-content`, or soft `bg-primary-soft text-primary` with no border for a small mark beside a message.
- **Island**: a floating toolbar, `surface-glass rounded-3xl` pinned `absolute top-4 left-4` (or any corner) over the page.
- **Kbd**: every key shown to the reader, one `<kbd>` per key, as `<span className="kbd"><span className="kbd-caps"><kbd>⌘</kbd><kbd>K</kbd></span><span className="kbd-label">cancel</span></span>`, the label optional. Add `data-tone="inverse"` on an ink or primary ground, such as a primary button, a banner or a tooltip. Keys are glyphs `⌘ ⇧ ⌥ ⌃ ↵ ↑ ↓ ← → ⇥ ⌫` or lowercase `esc` and `space`.

## Motion

Ease-out everywhere except a wind-up or a launch, which accelerate away on purpose (`var(--ease-windup)`, `var(--ease-launch)`). Exits leave at 0.7 of their enter, transform and opacity only, and nothing animates on a keyboard action. Only the part that changed moves: a button, an icon, a check, a dot or a count, never the row, card or field around it. Durations are tokens: `var(--duration-press)` 120ms for presses, `--duration-fast` 180ms for exits and small popovers, `--duration-snappy` 200ms as the default, `--duration-base` 300ms, `--duration-slow` 400ms for drawers with `var(--ease-drawer)`, and `--duration-windup` 80, `--duration-release` 120, `--duration-hold` 70 and `--duration-follow` 220 for the beat that marks finished work. A press scales to 0.97 (`active:scale-97`); a menu row or a segment only tints. The stylesheet already honours reduced motion.

## Example

```jsx
<div className="surface-card p-6 flex flex-col gap-3 max-w-md">
  <div className="typo-eyebrow text-subtle">Today</div>
  <h2 className="typo-heading-lg text-fg">Three threads need you</h2>
  <div className="typo-body text-muted">Cela drafted replies for two of them.</div>
  <div className="flex gap-2">
    <button type="button" className="btn btn-primary btn-sm focus-visible:focus-ring">Review drafts</button>
    <button type="button" className="btn btn-ghost btn-sm" data-tip="Hide until tomorrow">Later</button>
  </div>
</div>
```
