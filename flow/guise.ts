import type { Ink } from "../film/liquid";
import type { Stage } from "../film/stage";
import type { InkAvatarElement } from "../utils/ink-avatar";
import type { Look } from "./blot";

import { blend, circle, rippled, scaled, type Knock, type Shape } from "../film/shape";
import { clamp, mix } from "../film/time";
import { pullOf } from "../film/trace";
import { faceOf, stanceOf } from "./face";
import { linesOf, type Lines } from "./lines";
import { UNITS, type Place, type Spot } from "./place";
import { sprung, type Feel } from "./sprung";

export interface Guise {
  avatar?: InkAvatarElement;
  become: (look: Look, now: number) => void;
  draw: (frame: Frame, inks: Ink[]) => Place;
  form: (now: number) => void;
  formed: number;
  isDrop: boolean;
  isStill: (now: number) => boolean;
  knock: (knock: Knock) => void;
  melt: (now: number) => void;
  remove: () => void;
  step: (seconds: number) => void;
}
export interface Frame {
  isOpen: boolean;
  now: number;
  scale: number;
  speed: { x: number; y: number };
  spot: Spot;
}

const FEEL = {
  eyes: { damping: 0.55, hz: 3.4 },
  form: { damping: 0.5, hz: 2.4 },
  melt: { damping: 1, hz: 4.5 },
} satisfies Record<string, Feel>;

const DRAWS_AFTER = 0.16;
const RINGS = 0.95;

/** A drop with as much ink in it, so nothing is gained or lost when a thing melts. */
export const roundOf = (shape: Shape): number =>
  Math.sqrt(shape.reduce((sum, radius) => sum + radius * radius, 0) / shape.length);

/** Neighbours at rest must not melt together, so a piece only reaches for others while it is liquid itself. */
const reachOf = (size: number, loose: number): number => mix(4, Math.min(44, 6 + size * 0.35), clamp(loose));

export const guiseOf = (stage: Stage, start: { isDrop: boolean; look: Look }): Guise => {
  let { look } = start;
  let [was, is] = [circle(roundOf(look.shape)), look.shape];
  const form = sprung(start.isDrop ? 0 : 1, FEEL.form);
  const eyes = sprung(form.value, FEEL.eyes);
  let knocks: Knock[] = [];
  let face = look.likeness && faceOf(stage.cast, look.likeness);
  let lines: Lines[] = look.cuts && !start.isDrop ? [linesOf(stage.front, look)] : [];

  const turnInto = (shape: Shape, feel: Feel): void => {
    [was, is] = [blend(was, is, form.value), shape];
    form.snap(0);
    [form.feel, form.to] = [feel, 1];
  };
  const cut = (now: number): void => {
    if (look.cuts) lines.push(linesOf(stage.front, look, now + DRAWS_AFTER));
  };
  const heal = (now: number): void => {
    for (const each of lines) each.heal(now);
  };

  const self: Guise = {
    get avatar() {
      return look.likeness?.avatar;
    },
    become: (next, now) => {
      const last = look;
      look = next;
      if (next.likeness?.avatar !== last.likeness?.avatar) {
        if (next.likeness && last.likeness) next.likeness.avatar.pose = last.likeness.avatar.pose;
        face?.remove();
        face = next.likeness && faceOf(stage.cast, next.likeness);
      }
      if (self.isDrop) return;
      if (next.shape !== last.shape) turnInto(next.shape, FEEL.form);
      if (next.cuts === last.cuts) return;
      heal(now);
      cut(now);
    },
    draw: ({ isOpen, now, scale, speed, spot }, inks) => {
      const stance = stanceOf(self.avatar);
      const fast = Math.hypot(speed.x, speed.y);
      const pulled = Math.min(0.42, fast / 4200) * (1 - 0.6 * self.formed);
      const isPulled = pulled > Math.abs(stance.squash);
      const angle = isPulled ? Math.atan2(speed.y, speed.x) : Math.PI / 2;
      const stretch = 1 + (isPulled ? pulled : stance.squash);
      const turn = look.turn + stance.turn;
      const shape = rippled(blend(was, is, form.value), knocks, now);
      const [x, y] = [spot.x + stance.x * scale, spot.y + stance.y * scale];
      const goo = reachOf(spot.size, isOpen ? 1 : Math.max(1 - self.formed, fast / 160));
      inks.push({ angle, goo, shape: scaled(shape, scale), stretch, turn, x, y });

      const place: Place = { pull: pullOf({ angle, stretch, turn }), scale, x, y };
      face?.draw(place, shape, Math.max(0, eyes.value));
      for (const each of lines) {
        if (each.isOver(now)) each.remove();
        else each.draw(now, place);
      }
      lines = lines.filter((each) => !each.isOver(now));
      return place;
    },
    form: (now) => {
      self.isDrop = false;
      [eyes.feel, eyes.to] = [FEEL.eyes, 1];
      turnInto(look.shape, FEEL.form);
      cut(now);
    },
    get formed() {
      return self.isDrop ? 0 : clamp(form.value);
    },
    isDrop: start.isDrop,
    isStill: (now) =>
      !self.isDrop &&
      form.isStill(0.01) &&
      eyes.isStill(0.01) &&
      !lines.some((each) => each.isBusy(now)) &&
      !knocks.some(({ at }) => now - at < RINGS),
    /** Several at once would shake it out of shape, so each one after the first counts for less. */
    knock: (knock) => {
      const crowd = knocks.filter(({ at }) => knock.at - at < 0.5).length;
      knocks = [...knocks.filter(({ at }) => knock.at - at < 2), { ...knock, force: knock.force / (1 + crowd) }];
    },
    melt: (now) => {
      heal(now);
      if (self.isDrop) return;
      self.isDrop = true;
      [eyes.feel, eyes.to] = [FEEL.melt, 0];
      turnInto(circle(roundOf(look.shape)), FEEL.melt);
    },
    remove: () => {
      face?.remove();
      for (const each of lines) each.remove();
    },
    step: (seconds) => {
      form.step(seconds);
      eyes.step(seconds);
    },
  };
  return self;
};
