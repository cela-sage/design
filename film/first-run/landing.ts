import { boxOf } from "../box";
import type { Ink } from "../liquid";
import { circle } from "../shape";
import type { Stage } from "../stage";
import { draw, place, show } from "../svg";
import { Ease, mix, share, spring } from "../time";
import { readLine, setGlyph, setLine } from "../type";
import { BEAT, lifted, type Layout } from "./script";

export interface Landing {
  /** The real avatar on the finished screen. */
  face: { size: number; x: number; y: number };
  render: (now: number, inks: Ink[]) => void;
}

/** Act three. The whole sentence lifts into the real headline, and its full stop falls and opens into the button. */
export const land = (stage: Stage, root: HTMLElement, { at, out }: { at: Layout; out: string }): Landing => {
  const part = (name: string): HTMLElement | undefined =>
    root.querySelector<HTMLElement>(`[data-film="${name}"]`) ?? undefined;
  const parts = { face: part("face"), go: part("go"), lead: part("lead"), name: part("name"), title: part("title") };
  const face = boxOf(parts.face, stage);
  const button = parts.go?.querySelector("a, button") ?? undefined;
  const go = boxOf(button, stage);
  const corner = button ? (Number.parseFloat(getComputedStyle(button).borderRadius) || 0) / stage.unit : 0;
  const spots = parts.title ? readLine(parts.title, stage) : [];
  const [{ size, y: baseline } = { size: 60, y: 480 }] = spots;

  const flying = draw(stage.front, "g");
  const flyClip = draw(stage.defs, "clipPath", { id: `${stage.uid}-second` });
  draw(flyClip, "rect", { height: at.line.size * 1.02, width: at.width, y: at.line.baseline - at.line.size * 0.78 });
  const line = setLine(flying, out, { cx: at.middle, ...at.line });
  const homes = spots.slice(-line.length);

  const big = at.line.size / size;
  const inTitle = homes[0]?.cx ?? at.middle;
  const inLine = line[0]?.cx ?? at.middle;
  const beside = draw(stage.front, "g");
  const before = spots.slice(0, -line.length);
  const besideLine = (cx: number): number => inLine + (cx - inTitle) * big;
  const outside = besideLine(before.at(-1)?.cx ?? inTitle) + at.line.size / 2;
  const opening = before.map(({ cx, glyph }) => ({
    cx,
    from: besideLine(cx) - outside,
    node: setGlyph(beside, glyph, { size }),
  }));
  const pill = draw(stage.front, "rect", { fill: "var(--ink)" });

  const reveal = (node: HTMLElement | undefined, opacity: number): void => {
    if (!node) return;
    node.style.opacity = String(opacity);
    node.style.visibility = opacity > 0 ? "visible" : "hidden";
  };

  const render = (now: number, inks: Ink[]): void => {
    if (now >= BEAT.end) {
      for (const node of Object.values(parts)) {
        node?.style.removeProperty("opacity");
        node?.style.removeProperty("visibility");
      }
      return;
    }
    let stop = { x: at.middle, y: 0 };
    const lift = lifted(now);
    flying.setAttribute("clip-path", lift > 0 ? "none" : `url(#${stage.uid}-second)`);
    for (const [index, letter] of line.entries()) {
      const rise = spring(now - BEAT.second - 0.026 * index, { damping: 0.82, hz: 1.9 });
      const home = homes[index] ?? { cx: letter.cx, size: at.line.size, y: at.line.baseline };
      stop = {
        x: mix(letter.cx, home.cx, lift),
        y: mix(at.line.baseline + at.line.size * (1 - rise), home.y, lift),
      };
      show(letter.node, now > BEAT.second ? 1 : 0);
      place(letter.node, { scale: mix(1, home.size / at.line.size, lift), ...stop });
    }
    for (const { cx, from, node } of opening) {
      show(node, lift > 0 ? 1 : 0);
      place(node, { scale: mix(big, 1, lift), x: mix(from, cx, lift), y: mix(at.line.baseline, baseline, lift) });
    }

    const fall = share(now, BEAT.full, 0.3);
    if (now > BEAT.full - 0.12 && fall < 1) {
      inks.push({
        angle: Math.PI / 2,
        goo: 14,
        shape: circle(mix(3, 8, Ease.out(share(now, BEAT.full - 0.12, 0.2)))),
        stretch: 1 + 1.6 * fall * (1 - fall),
        x: mix(stop.x, go.x, Ease.inOut(fall)),
        y: mix(stop.y - 4, go.y, fall ** 2),
      });
    }
    const open = spring(now - BEAT.full - 0.28, { damping: 0.7, hz: 2.6 });
    const [width, height] = [mix(16, go.width, open), mix(16, go.height, Math.min(1.12, open * 1.25))];
    show(pill, now > BEAT.full + 0.28 ? 1 : 0);
    pill.setAttribute("width", String(width));
    pill.setAttribute("height", String(height));
    pill.setAttribute("rx", String(Math.min(height / 2, mix(8, corner, open))));
    pill.setAttribute("x", String(go.x - width / 2));
    pill.setAttribute("y", String(go.y - height / 2));

    reveal(parts.title, 0);
    reveal(parts.face, 0);
    reveal(parts.name, Ease.out(share(now, BEAT.name, 0.45)));
    reveal(parts.lead, Ease.out(share(now, BEAT.full + 0.12, 0.45)));
    reveal(parts.go, share(now, BEAT.full + 0.42, 0.18));
  };
  return { face: { ...face, size: face.width }, render };
};
