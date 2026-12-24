import type { Ink } from "../film/liquid";
import type { Stage } from "../film/stage";
import type { Look } from "./blot";

import { clamp, Ease, mix, share } from "../film/time";
import { guiseOf, type Guise } from "./guise";
import { farFrom, UNITS, type Spot } from "./place";
import { sprung, type Feel } from "./sprung";

type Phase =
  | { at: number; from: Spot; home: Piece; kind: "falls"; time: number }
  | { at: number; home: () => Piece | undefined; kind: "waits" }
  | { at: number; kind: "shrinks" }
  | { kind: "flows" }
  | { kind: "gone" };

export interface Piece {
  aim: (spot: Spot) => void;
  draw: (now: number, inks: Ink[]) => void;
  fall: (home: Piece, at: number) => void;
  guests: Set<Piece>;
  guise: Guise;
  isStill: (now: number) => boolean;
  phase: Phase;
  pour: (since: number, until: number) => void;
  push: (angle: number, speed: number) => void;
  remove: () => void;
  shift: (x: number, y: number) => void;
  shrink: (at: number) => void;
  speed: number;
  spot: Spot;
  step: (now: number, seconds: number) => void;
  take: (guest: Piece) => void;
  wait: (at: number, home: () => Piece | undefined) => void;
}

const FEEL = {
  drain: { damping: 1, hz: 0.75 },
  size: { damping: 0.7, hz: 2 },
  travel: { damping: 0.78, hz: 1.75 },
} satisfies Record<string, Feel>;

const SHRINK = 0.2;
const TRAIL = 0.09;
/** A drop narrower than this has no tail, or a row of them turns into streaks, and a wider one is a pool. */
const TAILED = [40, 110] as const;
/** The width anything has shrunk to by the time it goes in, so nothing larger than its home falls into it. */
const MOUTHFUL = 52;
const FORMS_AT = 0.55;

/** A piece never starts over: whatever it is told, it goes on from where it is and as fast as it is going. */
export const pieceOf = (stage: Stage, { isDrop, look, spot }: { isDrop: boolean; look: Look; spot: Spot }): Piece => {
  const [x, y] = [sprung(spot.x, FEEL.travel), sprung(spot.y, FEEL.travel)];
  const size = sprung(spot.size, FEEL.size);
  const guise = guiseOf(stage, { isDrop, look });
  let goal = spot;
  let pouring = { from: spot, since: -Infinity, until: -Infinity };
  let hunger = { guests: 0, size: spot.size };
  let trail: { at: number; x: number; y: number }[] = [];

  const land = (home: Piece, now: number): void => {
    self.phase = { kind: "gone" };
    home.guests.delete(self);
    const weight = Math.min(1, size.value / home.spot.size);
    const angle = Math.atan2(y.speed, x.speed);
    home.guise.knock({ angle: angle + Math.PI, at: now, force: 0.05 + 0.2 * weight });
    home.push(angle, 260 * weight);
  };
  /** What falls into ink speeds up on the way, so it runs on a clock and not on a spring. */
  const fall = ({ at, from, home, time }: Extract<Phase, { kind: "falls" }>, now: number): void => {
    if (home.phase.kind === "gone" || home.phase.kind === "shrinks") {
      self.shrink(now);
      return;
    }
    const gone = share(now, at, time);
    const breath = Ease.inOut(share(now, at - 0.1, 0.14)) * (1 - share(now, at + 0.04, 0.12));
    const [beforeX, beforeY] = [x.value, y.value];
    x.value = mix(from.x, home.spot.x, gone ** 1.6);
    y.value = mix(from.y, home.spot.y, gone ** 2.4) - breath * Math.min(16, from.size * 0.16);
    [x.speed, y.speed] = [(x.value - beforeX) * 60, (y.value - beforeY) * 60];
    size.snap(mix(from.size, Math.min(from.size * 0.62, MOUTHFUL), Ease.inOut(gone)));
    if (gone === 1) land(home, now);
  };
  const wellFrom = (home: Piece, now: number): void => {
    ({ x: x.value, y: y.value } = home.spot);
    size.value = Math.min(home.spot.size, goal.size) * 0.4;
    const angle = Math.atan2(goal.y - y.value, goal.x - x.value);
    self.push(angle, 180);
    home.guise.knock({ angle, at: now, force: -0.05 });
  };
  /** It grows by what falls into it, so not before that has landed. */
  const travel = (now: number, seconds: number): void => {
    const isPouring = now < pouring.until;
    const to = isPouring ? pouring.from : goal;
    [x.to, y.to] = [to.x, to.y];
    size.feel = isPouring ? FEEL.drain : FEEL.size;
    const left = hunger.guests && goal.size > hunger.size ? self.guests.size / hunger.guests : 0;
    size.to = now < pouring.since ? pouring.from.size : mix(goal.size, hunger.size, left);
    for (const spring of [x, y, size]) spring.step(seconds);
    const far = Math.hypot(x.to - x.value, y.to - y.value) / Math.max(12, size.to);
    if (!guise.isDrop || self.phase.kind !== "flows" || far > FORMS_AT) return;
    guise.knock({ angle: Math.atan2(-y.speed, -x.speed), at: now, force: 0.1 });
    guise.form(now);
  };

  const self: Piece = {
    aim: (to) => {
      goal = to;
      if (self.phase.kind === "falls") self.phase.home.guests.delete(self);
      if (self.phase.kind !== "waits") self.phase = { kind: "flows" };
    },
    draw: (now, inks) => {
      const { phase } = self;
      const shrunk = phase.kind === "shrinks" ? 1 - Ease.out(share(now, phase.at, SHRINK)) : 1;
      const scale = (size.value / UNITS) * shrunk;
      if (phase.kind === "waits" || phase.kind === "gone" || scale <= 0) return;
      const speed = { x: x.speed, y: y.speed };
      const isOpen = self.guests.size > 0 || now < pouring.until + 0.2;
      const place = guise.draw({ isOpen, now, scale, speed, spot: self.spot }, inks);

      const [first] = trail;
      const isTailed = size.value > TAILED[0] && size.value < TAILED[1] && self.speed > 420 && guise.formed < 0.5;
      if (!first || !isTailed) return;
      const [dx, dy] = [first.x - x.value, first.y - y.value];
      const long = Math.min(1, (size.value * 0.95) / (Math.hypot(dx, dy) || 1));
      inks.push({
        from: [place.x + dx * long, place.y + dy * long, 1],
        to: [place.x, place.y, (size.value / 2) * shrunk * 0.62],
      });
    },
    fall: (home, at) => {
      const time = mix(0.24, 0.46, clamp(farFrom(self.spot, home.spot) / 320));
      self.phase = { at, from: self.spot, home, kind: "falls", time };
      home.take(self);
      guise.melt(at);
    },
    guests: new Set(),
    guise,
    isStill: (now) =>
      self.phase.kind === "flows" &&
      !self.guests.size &&
      now > pouring.until + 0.2 &&
      guise.isStill(now) &&
      [x, y, size].every((spring) => spring.isStill(0.15)),
    phase: { kind: "flows" },
    pour: (since, until) => {
      const isAnother = pouring.until > since;
      pouring = {
        from: isAnother ? pouring.from : self.spot,
        since: isAnother ? Math.min(since, pouring.since) : since,
        until: Math.max(until, pouring.until),
      };
    },
    push: (angle, speed) => {
      x.speed += Math.cos(angle) * speed;
      y.speed += Math.sin(angle) * speed;
    },
    remove: guise.remove,
    shift: (dx, dy) => {
      for (const [spring, by] of [
        [x, dx],
        [y, dy],
      ] as const)
        spring.value += by;
      if (self.phase.kind !== "falls") return;
      const { from } = self.phase;
      self.phase.from = { ...from, x: from.x + dx, y: from.y + dy };
    },
    shrink: (at) => {
      if (self.phase.kind === "falls") self.phase.home.guests.delete(self);
      self.phase = { at, kind: "shrinks" };
    },
    get speed() {
      return Math.hypot(x.speed, y.speed);
    },
    get spot() {
      return { size: size.value, x: x.value, y: y.value };
    },
    step: (now, seconds) => {
      const { phase } = self;
      if (phase.kind === "waits") {
        if (now < phase.at) return;
        self.phase = { kind: "flows" };
        const home = phase.home();
        if (home) wellFrom(home, now);
      }
      if (phase.kind === "falls") fall(phase, now);
      else travel(now, seconds);
      guise.step(seconds);
      trail = [...trail.filter(({ at }) => now - at < TRAIL), { at: now, x: x.value, y: y.value }];
      if (phase.kind === "shrinks" && now > phase.at + SHRINK) self.phase = { kind: "gone" };
    },
    take: (guest) => {
      self.guests.add(guest);
      hunger = { guests: self.guests.size, size: size.value };
    },
    wait: (at, home) => {
      self.phase = { at, home, kind: "waits" };
    },
  };
  return self;
};
