import {
  blend,
  boxOf,
  circle,
  Ease,
  fromPath,
  mix,
  openStage,
  rippled,
  scaled,
  share,
  show,
  spring,
  standIn,
  type Film,
  type Ink,
} from "../../film";

/** Drawn 32 units wide, round its middle at 16 16. */
export const PEAR =
  "M16 3C19 3 20.2 5.6 20.6 9C21.1 13 27 15.6 27 21.6C27 27.4 22 30 16 30C10 30 5 27.4 5 21.6C5 15.6 10.9 13 11.4 9C11.8 5.6 13 3 16 3Z";

const BEAT = { first: 0.1, second: 0.45, form: 1.05, end: 2.1 };
const FALL = 0.45;

/** Two drops fall into one, and it becomes a pear. Ends as the screen in `root`, whose pear is marked `data-film="pear"`. */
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
