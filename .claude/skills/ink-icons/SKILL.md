---
name: "ink-icons"
description: "Draw, add, review or redraw an icon for Ink, the design system, and its Vue package. Use whenever a screen, component or mockup needs an icon, when anyone reaches for Lucide or another icon library, or asks whether something should have an icon at all."
---

# Ink icons

Ink's icons are its own. Each is one path, drawn by hand when a screen needs it. There is no icon library behind the set, and Lucide is not a fallback: if the icon is not in the set, draw it.

The set lives in two places that must stay the same:

- **Ink**, the design system artifact: the `PATHS` map in its component source, the `IconName` type, and the list under Iconography in its README.
- **The Vue package**, `cela-sage/design`: `utils/icons.ts`, with keys in alphabetical order. `ICONS.md` there explains the set and maps old Lucide names to Ink names.

Ink comes first. A look changes in Ink and is then copied to the package, never the other way round.

## 1. Ask whether it needs an icon

Most requests for an icon end here. An icon is a word written on a fill, so it earns its place only where it replaces a word.

Yes:

- In the frame, where the place is known at a glance: back, search, a panel toggle.
- As a kind: the tool in a tool call, the mark in a tag, a file's type.
- On a control too small for a word, with a spoken label.

No:

- **Beside a label that already says it.** "Edit" needs no pencil and "Undo" needs no arrow.
- **To name a decision.** Approve, reject and merge are words on buttons.
- **To carry a count or a state.** No dot, no badge. A count is a number beside the icon, and state belongs to the agent's avatar and its state pill.
- **To show something is alive or busy.** Nothing spins. A status line says what is happening, and only agents have faces.
- **As decoration**, or as an emoji.

If the answer is no, say so in one line and offer the wording instead.

## 2. Look in the set first

Read the current list in Ink's README or in `utils/icons.ts`. If the meaning is already there under another name, use it. One meaning gets one icon: `link` covers every kind of link, `fileAudio` covers every audio file.

## 3. Name it

camelCase, named for what it shows and not for where it is used: `folderOpen`, not `projectPicker`. Use the name people already know, which is usually the common icon name without its number or suffix (`trash`, not `trash2`).

## 4. Draw it

Each rule follows from an Ink principle, so keep the reason in mind when a case is unclear.

**One line, never a fill.** Fills belong to controls and to agents. An icon is text's colour and text's weight.

- `viewBox="0 0 16 16"`, a single `path`, no fill, `stroke="currentColor"`.
- Stroke 1.25 at 16px, round caps and round joins. At 24px the stroke is 1.5px on screen.
- Live area 11 by 11, from 2.5 to 13.5. Keep 2.5 clear on every side and centre the glyph.
- Coordinates on half pixels. Arc end points may carry one decimal.
- Straight lines and circular arcs only. No bezier curves.
- Five strokes at most. Dots do not count.

**Round, not pointy.**

- A closed outline has round corners: radius 2, or 1.5 when the shape is narrower than 9.
- Small parts are circles.
- A slanted corner takes a radius-1 arc.
- Open strokes (chevrons, arrows, checks) stay as they are. Their round caps and joins already make them round.

**The glyph people already know.** A magnifier is search, a chevron is a direction, a bin is delete. Invent a shape only for a thing that is Ink's own.

**Quiet and still.** One colour. Nothing animated. It must read in pure black on white at 16px, because Ink has to survive a one-bit screen.

Path recipes:

```
Rounded rectangle at x,y of size w,h with radius r
  M{x+r} {y} h{w-2r} a{r} {r} 0 0 1 {r} {r} v{h-2r} a{r} {r} 0 0 1 -{r} {r}
  h-{w-2r} a{r} {r} 0 0 1 -{r} -{r} v-{h-2r} a{r} {r} 0 0 1 {r} -{r} z

Circle at cx,cy with radius r
  M{cx+r} {cy} a{r} {r} 0 1 1 -{2r} 0 a{r} {r} 0 0 1 {2r} 0 z

Dot at x,y
  M{x} {y} h.01          the round cap turns it into a dot
```

## 5. Check it on the sheet

Do not trust the path by reading it. Render it. Save the page below, put the new icon first in `ICONS` followed by four to six icons it will sit beside, open it in a browser and take a screenshot.

```html
<!doctype html>
<meta charset="utf-8">
<title>Ink icon check</title>
<style>
  body { margin: 0; font: 12px/1.4 ui-monospace, Menlo, monospace; }
  .theme { padding: 20px; display: flex; flex-wrap: wrap; gap: 14px 18px; }
  .dark { background: #161616; color: #b0b0b0; --ink: #ededed; --line: #343434; }
  .light { background: #d5d5d5; color: #454545; --ink: #1c1c1c; --line: #cdcdcd; }
  figure { margin: 0; width: 92px; display: flex; flex-direction: column; gap: 6px; }
  figure.bad figcaption { color: #f87171; }
  .light figure.bad figcaption { color: #b61819; }
  .row { display: flex; align-items: center; gap: 10px; color: var(--ink); }
  .big { width: 64px; height: 64px; background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px); background-size: 4px 4px; outline: 1px solid var(--line); }
  svg { fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; display: block; }
  figcaption { white-space: pre; }
</style>
<div class="theme dark" id="dark"></div>
<div class="theme light" id="light"></div>
<script>
const ICONS = {
  candidate: "M4.5 3h7a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2zM5.5 7h5M5.5 9.5h3",
};
const NS = "http://www.w3.org/2000/svg";
function icon(d, size, live) {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 16 16"); svg.setAttribute("width", size); svg.setAttribute("height", size);
  svg.setAttribute("stroke-width", size > 20 ? 1.5 * 16 / size : 1.25);
  if (live) svg.innerHTML = '<rect x="2.5" y="2.5" width="11" height="11" stroke="#36cfc9" stroke-width=".12" stroke-dasharray=".4 .4"/>';
  const path = document.createElementNS(NS, "path"); path.setAttribute("d", d); svg.appendChild(path);
  return svg;
}
function measure(d) {
  const svg = icon(d, 16); document.body.appendChild(svg);
  const b = svg.querySelector("path").getBBox(); svg.remove();
  const numbers = (d.replace(/h\.01/g, "").match(/-?\d*\.?\d+/g) || []).map(Number);
  const faults = [];
  const margin = Math.min(b.x, b.y, 16 - b.x - b.width, 16 - b.y - b.height);
  if (margin < 2.4) faults.push("margin " + margin.toFixed(2));
  if (numbers.some((n) => Math.abs(n * 2 - Math.round(n * 2)) > 1e-6) && !/[aA]/.test(d)) faults.push("off half px");
  if (/[cCsSqQtT]/.test(d)) faults.push("curve");
  const strokes = d.split(/(?=[mM])/).filter((sub) => !/h\.01|a\.6/.test(sub)).length;
  if (strokes > 5) faults.push("over 5 strokes");
  const cx = b.x + b.width / 2 - 8, cy = b.y + b.height / 2 - 8;
  if (Math.abs(cx) > 0.5 || Math.abs(cy) > 0.5) faults.push("centre " + cx.toFixed(2) + "," + cy.toFixed(2));
  return { size: b.width.toFixed(1).replace(".0", "") + "x" + b.height.toFixed(1).replace(".0", ""), faults };
}
for (const id of ["dark", "light"]) {
  for (const [name, d] of Object.entries(ICONS)) {
    const m = measure(d);
    const figure = document.createElement("figure"); if (m.faults.length) figure.className = "bad";
    const big = document.createElement("div"); big.className = "big"; big.style.color = "var(--ink)"; big.appendChild(icon(d, 64, true));
    const row = document.createElement("div"); row.className = "row"; row.append(icon(d, 16), icon(d, 24));
    const caption = document.createElement("figcaption"); caption.textContent = name + "\n" + m.size + (m.faults.length ? "\n" + m.faults.join("\n") : "");
    figure.append(big, row, caption); document.getElementById(id).appendChild(figure);
  }
}
</script>
```

The sheet shows each icon enlarged on the grid with the live area dashed, then at 16px and 24px, in dark and in light. A red caption names a fault: a thin margin, a point off the half pixel, a bezier curve, too many strokes, or a glyph that sits off centre.

A clean caption is not a pass. Look at the 16px row yourself and ask:

- Can I name it without the caption?
- Does it weigh the same as its neighbours, neither heavier nor lighter?
- Do any two lines touch or fill in at 16px? If so, remove detail. Do not shrink it.
- Does it still read in light?

A few glyphs are allowed a fault for a reason, such as an arrow whose head makes it sit off centre. Keep one only when fixing it would make the icon read worse, and say so.

## 6. Add it, Ink first

1. **Ink**: add the path to `PATHS` in alphabetical order, add the name to `IconName`, add it to the list and the count under Iconography in the README, rebuild the bundle and publish. The Icons page in Ink picks it up by itself.
2. **The Vue package**: add the same key and path to `utils/icons.ts` in alphabetical order. `IconName` and the Storybook Icons page follow by themselves. Update the count in `ICONS.md`.
3. Use it through an `icon` prop or the `Icon` component. Never paste a one-off SVG into a screen.

## Reviewing or redrawing

Run the same steps on an icon that already exists: does the place need an icon at all (step 1), then the sheet (step 5). When a redraw changes a shape people already use, show the old and the new side by side at 16px before replacing it.

## Six that Ink does not draw

Ink has no bell, no muted bell, no loader, no smile, no smile with a plus and no bot, and none of them is to be drawn. There is one count in one place and no bell, the interface never spins, and only agents have faces.