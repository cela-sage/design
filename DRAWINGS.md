# Drawings

An agent answers with a picture when words are slower: a small svg, or a widget the person can play with. It should look like the app around it, so the agent names the parts and Ink picks every colour, font and size. This file says what the parts are.

`drawing/drawing.css` is for a frame of its own that holds one drawing and nothing else, because it also styles bare elements such as `button` and `table`. It needs `css/tokens.css` beside it, Geist, and the arrowhead of `drawing/arrow.svg` once in the page:

```ts
import arrow from "@cela/design/drawing/arrow?raw";
import drawing from "@cela/design/drawing/css?raw";
import tokens from "@cela/design/css/tokens?raw";
```

Put both stylesheets in a cascade layer when older drawings with styles of their own share the frame, so those keep winning.

## Rules

- **Name the part, never its look.** No hex, no font, no size. A part Ink has no name for takes a token, such as `var(--line-strong)`.
- **One part matters.** `ink-main` goes on it, once in a drawing. It takes the colour of the agent who drew it, from `--ink-who`, and `invert` where no agent did. Everything else stays grey, so the eye lands there first.
- **Green and red mean passed and failed.** `ink-good` and `ink-bad` always stand beside a check, a cross or a word.
- **Words never cross a line.** A box is 24px wider than its longest line, at about 7px a letter, and a label sits beside its arrow.
- **Draw at the size it is read.** A `viewBox` 640 wide is a whole message in a chat, so its words come out at 14px and 12px.

## In an svg

| Class | Goes on | What it is |
|---|---|---|
| `ink-box` | `rect`, `circle`, `ellipse`, `path` | A thing |
| `ink-area` | `rect` | What several things are inside of |
| `ink-bar` | `rect` | A bar of a chart |
| `ink-line` | `line`, `path` | A link, an axis, a series |
| `ink-arrow` | `line`, `path` | A link with a direction. It ends on the edge of the box |
| `ink-dashed` | a line or an arrow | What may not happen, or is not there yet |
| `ink-title` | `text` | The name of a thing |
| `ink-note` | `text` | What is said about it |
| `ink-main` | a part, or the `g` around a box and its words | The one part that matters |
| `ink-good`, `ink-bad` | words, a box, a bar, a line | Passed, failed |

```svg
<svg viewBox="0 0 640 60">
  <rect class="ink-box" width="160" height="60" />
  <text class="ink-title" x="80" y="26" text-anchor="middle">Download queue</text>
  <text class="ink-note" x="80" y="44" text-anchor="middle">asks for the next piece</text>
  <path class="ink-arrow" d="M160 30H240" />
  <g class="ink-main">
    <rect class="ink-box" x="240" width="160" height="60" />
    <text class="ink-title" x="320" y="26" text-anchor="middle">Saved regions</text>
    <text class="ink-note" x="320" y="44" text-anchor="middle">180 MB for a valley</text>
  </g>
</svg>
```

## In a widget

Headings, paragraphs, buttons, inputs, `label`, `output`, `code` and tables need no class. Three more give it a layout:

| Class | What it is |
|---|---|
| `ink-panel` | The card a widget sits in |
| `ink-stats` | A row of numbers |
| `ink-stat` | One of them: a `b` for the number and a `span` for its words |

`ink-main` on a button makes it the one to press, in `invert`, since a control never takes an agent's colour. On an `ink-stat` it is the number that matters.
