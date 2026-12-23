import { folder, folderShape } from "../folder";
import type { Ink } from "../liquid";
import type { Point } from "../path";
import { blend, circle, fromPath, rippled, scaled, type Knock } from "../shape";
import type { Stage } from "../stage";
import { draw, place, show } from "../svg";
import { Ease, mix, ring, share, spring } from "../time";
import { setLine } from "../type";
import { BEAT, type FirstRun, type Layout } from "./script";

/** The comma of Geist 500, in its own 1000 units, since only a path can turn into a drop. */
const COMMA = "M171 0V-123H44V0H90L49 156H110Z";
const LETTER_MASS = 430;
const FOLDERS_MASS = 10600;

interface Hit extends Knock {
  mass: number;
}
export interface Gathering {
  at: (now: number) => Point;
  radius: (now: number) => number;
  render: (now: number, inks: Ink[]) => void;
}

/** Act one. "Folders in," lands, its comma lets go and becomes a drop, and everything falls into it. */
export const gather = (stage: Stage, { folders }: FirstRun, at: Layout): Gathering => {
  const { baseline, size } = at.type;
  const line = draw(stage.front, "g");
  const clip = draw(stage.defs, "clipPath", { id: `${stage.uid}-first` });
  draw(clip, "rect", { height: size * 1.02, width: at.width, y: baseline - size * 0.76 });
  const all = setLine(line, "Folders in,", { cx: at.middle, ...at.type });
  const comma = all.at(-1);
  const letters = all.slice(0, -1).map((letter) => {
    const start = BEAT.letters + (Math.abs(letter.cx - at.middle) / 500) * 0.2;
    return { ...letter, land: start + 0.4, start };
  });

  const count = folders.length;
  const reach = Math.min(190, 1140 / Math.max(1, count - 1));
  const shape = folderShape();
  const shelf = folders.map((name, index) => {
    const start = BEAT.pull + 0.09 * ((index * 3) % count);
    const piece = folder(stage.front, name, `${stage.uid}-f${index}`);
    piece.fill(1, 0);
    return {
      come: BEAT.folders + 0.055 * ((index * 5) % count),
      home: [at.middle + (index - (count - 1) / 2) * reach, at.shelf + (index % 2 ? 27 : -27)] as const,
      land: start + 0.44,
      piece,
      start,
      tilt: [-7, 5, -3, 6, -5, 4, 8][index % 7] ?? 0,
    };
  });

  const hits: Hit[] = [
    ...letters.map(({ cx, land }) => ({
      angle: Math.atan2(baseline - 60 - at.pool, cx - at.middle),
      at: land,
      force: 0.07,
      mass: LETTER_MASS,
    })),
    ...shelf.map(({ home, land }) => ({
      angle: Math.atan2(home[1] - at.pool, home[0] - at.middle),
      at: land,
      force: 0.17,
      mass: FOLDERS_MASS / count,
    })),
  ];
  const radius = (now: number): number => {
    let mass = 26 ** 2;
    for (const hit of hits) mass += hit.mass * Ease.out(share(now, hit.at - 0.05, 0.22));
    return Math.sqrt(mass);
  };

  const release = BEAT.comma + 0.14;
  const start: Point = [(comma?.x ?? at.middle) + 0.11 * size, baseline - 0.03 * size];
  const pool = (now: number): Point => {
    const flight = share(now, release, 0.5);
    let x = mix(start[0], at.middle, Ease.inOut(flight));
    let y = mix(start[1], at.pool, Math.sin((flight * Math.PI) / 2));
    for (const { angle, at: hit, force } of hits) {
      const push = force * 150 * ring(now - hit, { decay: 7, hz: 2.4 });
      x -= Math.cos(angle) * push;
      y -= Math.sin(angle) * push;
    }
    return [x, y + 34 * Ease.inOut(share(now, BEAT.gather, BEAT.leap - BEAT.gather))];
  };
  const drop = fromPath(COMMA, { cx: 110, cy: -30, unit: 1000 / size });

  const risen = (now: number, index: number): number =>
    baseline + size * (1 - spring(now - BEAT.type - 0.028 * index, { damping: 0.82, hz: 1.9 }));

  const dropLetters = (now: number): void => {
    const [px, py] = pool(now);
    for (const [index, { cx, land, node, start: from }] of letters.entries()) {
      const fall = share(now, from, land - from);
      show(node, fall < 1 ? 1 : 0);
      if (fall >= 1) continue;
      const breath = Ease.inOut(share(now, from - 0.12, 0.12)) * (1 - share(now, from, 0.1));
      const pulled = fall ** 2.2;
      const scale = mix(1, 0.12, Ease.in(fall));
      const angle = (cx > at.middle ? 1 : -1) * 34 * pulled;
      const turn = (angle * Math.PI) / 180;
      const scaleY = scale * (1 + 0.5 * Math.sin(fall * Math.PI) * fall);
      const foot = size * 0.3 * scaleY;
      place(node, {
        angle,
        scale,
        scaleY,
        x: mix(cx, px, pulled) - Math.sin(turn) * foot,
        y: mix(risen(now, index) - size * 0.3 - breath * 12, py, pulled) + Math.cos(turn) * foot,
      });
    }
  };

  const dropFolders = (now: number, inks: Ink[]): void => {
    const [px, py] = pool(now);
    for (const [index, { come, home, land, piece, start: from, tilt }] of shelf.entries()) {
      const fall = share(now, from, land - from);
      show(piece.node, now >= come && fall < 1 ? 1 : 0);
      if (now < come || fall >= 1) continue;
      const arrive = spring(now - come, { damping: 0.62, hz: 1.7 });
      const breath = Ease.inOut(share(now, from - 0.14, 0.14)) * (1 - share(now, from, 0.1));
      const sway = Math.sin((now + index) * 1.6) * 3 * (1 - fall);
      const x = mix(home[0], px, fall ** 1.6);
      const y = mix(home[1] - 520 * (1 - arrive) + sway - breath * 16, py, fall ** 2.4);
      const aim = (Math.atan2(py - home[1], px - home[0]) * 180) / Math.PI - 90;
      const angle = mix(tilt * arrive + (1 - arrive) * 26, aim, Ease.inOut(share(fall, 0, 0.7)));
      const scale = 12.4 * mix(1, 0.3, Ease.in(fall));
      const long = Math.sqrt(1 + 0.45 * Math.sin(fall * Math.PI) * fall);
      piece.put({ angle, scale: scale / long, scaleY: scale * long, x, y });
      piece.label(1 - share(fall, 0.35, 0.3));
      if (fall < 0.4) continue;
      const turn = (angle * Math.PI) / 180;
      inks.push({ angle: turn + Math.PI / 2, goo: 64, shape: scaled(shape, scale * 0.97), stretch: long, turn, x, y });
    }
  };

  const dropComma = (now: number, inks: Ink[]): void => {
    if (!comma) return;
    const nod = now - BEAT.comma;
    show(comma.node, nod < 0.14 ? 1 : 0);
    place(comma.node, { angle: 7 * ring(nod, { decay: 2, hz: 7 }), x: comma.cx, y: risen(now, all.length - 1) });
    if (now < release || now >= BEAT.leap) return;
    const [x, y] = pool(now);
    const [bx, by] = pool(now + 0.012);
    const [ax, ay] = pool(now - 0.012);
    const speed = Math.hypot(bx - ax, by - ay) / 0.024;
    const crouch = 1 - 0.2 * Ease.inOut(share(now, BEAT.gather, BEAT.leap - BEAT.gather));
    const round = circle(mix(20, radius(now), Ease.out(share(now, release, 0.45))));
    inks.push({
      angle: crouch < 1 ? Math.PI / 2 : Math.atan2(by - ay, bx - ax),
      goo: 64,
      shape: rippled(blend(drop, round, Ease.inOut(share(now, release, 0.3))), hits, now),
      stretch: crouch < 1 ? crouch : 1 + Math.min(0.42, speed / 5200),
      x,
      y,
    });
  };

  const render = (now: number, inks: Ink[]): void => {
    line.setAttribute("clip-path", now > BEAT.letters - 0.15 ? "none" : `url(#${stage.uid}-first)`);
    dropLetters(now);
    dropFolders(now, inks);
    dropComma(now, inks);
  };
  return { at: pool, radius, render };
};
