import { actor, CHIEF, blink, glance, hop, waking } from "../cast";
import type { Ink } from "../liquid";
import { leap } from "../leap";
import { route, type Point } from "../path";
import { pour } from "../pour";
import { blend, circle } from "../shape";
import type { Stage } from "../stage";
import { draw, show } from "../svg";
import { clamp, Ease, mix, share, spring } from "../time";
import type { Gathering } from "./gather";
import type { Landing } from "./landing";
import { BEAT, type FirstRun, type Layout } from "./script";

/** Act two. The pool leaps to the top, pours down the lines an organization is drawn with, and every drop becomes someone. */
export const organization = (
  stage: Stage,
  { domains }: FirstRun,
  { at, gathered, landing }: { at: Layout; gathered: Gathering; landing: Landing },
): ((now: number, inks: Ink[]) => void) => {
  const { chief: top, lead, middle, team } = at;
  const chart = draw(stage.back, "g");
  const chief = actor(stage.cast, CHIEF);
  const drop = (top.size / 32) * 15;
  const full = gathered.radius(BEAT.leap);
  const jump = leap({
    from: gathered.at(BEAT.leap),
    radius: (now) => mix(full, drop, Ease.inOut(share(now, BEAT.pour - 0.06, 0.62))),
    start: BEAT.leap,
    to: [middle, top.y],
  });

  const wire = (d: string, { hidden, length, start, time }: Record<"hidden" | "length" | "start" | "time", number>) => {
    const node = draw(chart, "path", {
      d,
      fill: "none",
      stroke: "var(--line-strong)",
      "stroke-dasharray": `${length} ${length}`,
      "vector-effect": "non-scaling-stroke",
    });
    return (now: number, opacity: number): void => {
      const drawn = clamp(Ease.inOut(share(now, start, time)) - hidden / length);
      show(node, drawn > 0 ? opacity : 0);
      node.setAttribute("stroke-dashoffset", String(length * (1 - drawn)));
    };
  };

  const spread = Math.min(296, 1184 / Math.max(1, domains.length));
  const foot = lead.y + lead.size / 2 + 38;
  const wires: ReturnType<typeof wire>[] = [];
  const people = domains.map(({ members, name, who }, index) => {
    const x = middle + (index - (domains.length - 1) / 2) * spread;
    const start = BEAT.pour + 0.035 * index;
    const down = route(
      [
        [middle, top.y],
        [middle, lead.bar],
        [x, lead.bar],
        [x, lead.y],
      ],
      12,
    );
    const run = pour(stage.back, { radius: 17, route: down, start, time: 0.6, tip: 34 });
    wires.push(
      wire(`M${middle} ${top.y + top.size / 2}V${lead.bar}H${x}V${lead.y - lead.size / 2}`, {
        hidden: top.size / 2,
        length: down.length,
        start,
        time: 0.6,
      }),
    );
    const label = draw(chart, "text", {
      class: "ink-film__label",
      "text-anchor": "middle",
      x,
      y: lead.y + lead.size / 2 + 26,
    });
    label.textContent = name;
    const seats = members.map((face, seat) => {
      const seatX = x + (seat - (members.length - 1) / 2) * team.gap;
      const from = start + 0.58 + 0.03 * seat;
      const across = route(
        [
          [x, lead.y],
          [x, team.bar],
          [seatX, team.bar],
          [seatX, team.y],
        ],
        8,
      );
      wires.push(
        wire(`M${x} ${foot}V${team.bar}H${seatX}V${team.y - team.size / 2}`, {
          hidden: foot - lead.y,
          length: across.length,
          start: from,
          time: 0.42,
        }),
      );
      return {
        actor: actor(stage.cast, face),
        run: pour(stage.back, { radius: 9, route: across, start: from, time: 0.42, tip: 18 }),
        x: seatX,
      };
    });
    return { actor: actor(stage.cast, who), label, run, seats, x };
  });

  return (now: number, inks: Ink[]): void => {
    const formed = share(now, BEAT.pour + 0.34, 0.36);
    if (now >= BEAT.leap && formed < 1) jump.run(now, inks);
    for (const { run, seats } of people) {
      run.run(now, inks);
      for (const seat of seats) seat.run.run(now, inks);
    }

    const push = Ease.inOut(share(now, BEAT.push, 0.95));
    const near = 1 - share(push, 0, 0.35);
    for (const string of wires) string(now, near);

    const { face } = landing;
    const zoom = mix(1, 4.4, Ease.inOut(share(now, BEAT.push, 0.8)));
    const [chiefX, chiefY] = [mix(middle, face.x, push), mix(top.y, face.y, push)];
    chart.setAttribute("transform", `translate(${chiefX} ${chiefY}) scale(${zoom}) translate(${-middle} ${-top.y})`);
    const seen = (x: number, y: number): Point => [chiefX + (x - middle) * zoom, chiefY + (y - top.y) * zoom];

    const [px, py] = jump.at(now);
    const settling = spring(now - BEAT.pour - 0.34, { damping: 0.55, hz: 2.6 });
    const soft = blend(circle(15), chief.silhouette, settling);
    chief.act({
      color: Ease.out(share(now, BEAT.pour + 0.34, 0.34)),
      open: spring(now - BEAT.pour - 0.62, { damping: 0.6, hz: 3.4 }),
      opacity: formed > 0 ? 1 : 0,
      pose: {
        ...glance(
          [
            [0, 0, 0],
            [BEAT.pour + 0.7, -26, -20],
            [BEAT.pour + 1, 26, -20],
            [BEAT.life, 0, -14],
            [BEAT.push + 0.1, 0, 0],
            [BEAT.full, 0, -20],
            [BEAT.end - 0.22, 0, 0],
          ],
          now,
        ),
        ...hop(now - BEAT.push - 0.18, 0),
        lid: Math.min(...[BEAT.pour + 1.35, BEAT.push + 0.12, BEAT.end - 0.12].map((shut) => blink(now, shut))),
      },
      ...(formed < 1 && { shape: soft }),
      size: mix(top.size, face.size, push),
      x: mix(px, face.x, push),
      y: mix(py, face.y, push),
    });

    for (const [
      index,
      {
        actor: one,
        label,
        run: { land },
        seats,
        x,
      },
    ] of people.entries()) {
      const born = now - land;
      const woken = born - 0.26;
      const grown = mix(0.74, 1, Ease.out(share(born, -0.04, 0.4)));
      const [sx, sy] = seen(x, lead.y);
      const wave = BEAT.life + 0.07 * index;
      const inward = x < middle ? 1 : -1;
      if (born > 0 && woken < 0.3) inks.push({ goo: 26, shape: circle(lead.size * 0.44 * grown), x, y: lead.y });
      one.act({
        ...waking(woken),
        opacity: born > -0.02 && sy < at.height + 260 ? 1 : 0,
        pose: {
          ...glance(
            [
              [0, 0, 0],
              [land + 0.42, 20 * inward, 20],
              [land + 0.68, 0, -22],
              [wave + 0.3, 14 * inward, 16],
              [BEAT.push, 0, 0],
            ],
            now,
          ),
          ...hop(now - wave, 7),
          lid: blink(now, land + 0.66),
        },
        size: lead.size * grown * zoom,
        x: sx,
        y: sy,
      });
      show(label, Ease.out(share(now, land + 0.62, 0.3)) * near);
      for (const [
        seat,
        {
          actor: member,
          run: { land: seated },
          x: seatX,
        },
      ] of seats.entries()) {
        const alive = now - seated + 0.03;
        const [mx, my] = seen(seatX, team.y);
        member.act({
          ...waking(alive),
          opacity: alive > 0 && my < at.height + 260 ? 1 : 0,
          pose: {
            ...glance(
              [
                [0, 0, 0],
                [seated + 0.2, (x - seatX) / 5, 22],
                [wave + 0.42, 0, 0],
              ],
              now,
            ),
            ...hop(now - wave - 0.12 - 0.04 * seat, 6),
            lid: blink(now, seated + 0.5),
          },
          size: team.size * mix(0.7, 1, spring(alive, { damping: 0.6, hz: 2.6 })) * zoom,
          x: mx,
          y: my,
        });
      }
    }
  };
};
