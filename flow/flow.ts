import type { Ink } from "../film/liquid";

import { openStage } from "../film/stage";
import { Clock } from "../utils/clock";
import { followers } from "../utils/space";
import { lookOf, type Blot } from "./blot";
import { roundOf } from "./guise";
import { isWet, readMarks, setWet, spotOf, type Mark, type Marks } from "./marks";
import { pieceOf, type Piece } from "./piece";
import { farFrom, isSameSpot, UNITS } from "./place";
import { streamOf, type Stream } from "./stream";
import { watch } from "./watch";

const GAP = { born: 0.05, fallen: 0.06 };
const SLOWEST = 1 / 24;

export const openFlow = (root: HTMLElement, blots: ReadonlySet<() => Blot>): (() => void) => {
  const stage = openStage(root);
  const pieces = new Map<string, Piece>();
  const streams = new Map<string, Stream>();
  const origins = new Map<string, string>();
  let marks: Marks = new Map();
  let handle = 0;
  let last: number | undefined;
  let now = 0;

  const read = (): Marks => {
    stage.fit();
    const found = readMarks(blots, stage);
    for (const [id, mark] of found) {
      mark.isThere ||= pieces.has(id);
      if (mark.blot.from) origins.set(id, mark.blot.from);
    }
    return found;
  };

  const lift = (id: string, { blot, look = lookOf(blot), spot }: Mark): Piece => {
    const known = pieces.get(id);
    if (known) return known;
    const piece = pieceOf(stage, { isDrop: false, look, spot });
    pieces.set(id, piece);
    setWet(blot, true);
    return piece;
  };
  const dry = (id: string, piece: Piece): void => {
    piece.remove();
    pieces.delete(id);
    const mark = marks.get(id);
    if (mark) {
      mark.isThere = true;
      setWet(mark.blot, false);
    }
    if (piece.guise.avatar) piece.guise.avatar.follow = undefined;
  };

  const homeOf = (id: string): Piece | undefined => {
    const seen = new Set([id]);
    for (let home = origins.get(id); home && !seen.has(home); home = origins.get(home)) {
      seen.add(home);
      const mark = marks.get(home);
      const piece = pieces.get(home) ?? (mark?.isThere ? lift(home, mark) : undefined);
      if (piece && (piece.phase.kind === "flows" || piece.phase.kind === "falls")) return piece;
    }
    return undefined;
  };

  /** The nearest goes first, so two that fall along the same line never run into each other. */
  const leave = (leaving: [id: string, was: Mark][]): void => {
    const gone = leaving.map(([id, was]) => ({ piece: lift(id, was), way: was.blot.leave, home: homeOf(id) }));
    const far = ({ home, piece }: (typeof gone)[number]): number => (home ? farFrom(piece.spot, home.spot) : 0);
    const fallen = new Map<Piece, number>();
    for (const { home, piece, way } of gone.sort((one, other) => far(one) - far(other))) {
      if (way === "shrink" || !home || piece.phase.kind === "waits") {
        piece.shrink(now);
        continue;
      }
      const count = fallen.get(home) ?? 0;
      fallen.set(home, count + 1);
      piece.fall(home, now + GAP.fallen * count);
    }
  };

  const well = (id: string, { blot, spot }: Mark, at: number): void => {
    const piece = pieceOf(stage, { isDrop: true, look: lookOf(blot), spot: { ...spot, size: 0 } });
    piece.wait(at, () => homeOf(id));
    piece.aim(spot);
    pieces.set(id, piece);
  };
  const pour = (id: string, { blot, spot }: Mark, { at, home }: { at: number; home: Piece }): void => {
    const tip = (roundOf(lookOf(blot).shape) * spot.size) / UNITS;
    const stream = streamOf(stage, { from: home.spot, start: at, time: blot.for, tip, to: spot });
    streams.get(id)?.remove();
    streams.set(id, stream);
    home.pour(at, stream.land);
  };
  const land = (id: string, { runsIn, to }: Stream): void => {
    const mark = marks.get(id);
    if (!mark) return;
    const piece = pieceOf(stage, { isDrop: true, look: lookOf(mark.blot), spot: to });
    piece.guise.knock({ angle: runsIn + Math.PI, at: now, force: 0.24 });
    piece.push(runsIn, 260);
    pieces.set(id, piece);
  };

  const arrive = (arriving: [id: string, mark: Mark][]): void => {
    const homes = new Set<Piece>();
    for (const [, mark] of arriving) mark.isThere = false;
    for (const [index, [id, mark]] of arriving.entries()) {
      const at = now + (mark.blot.at ?? GAP.born * index);
      const home = mark.blot.isPoured ? homeOf(id) : undefined;
      setWet(mark.blot, true);
      if (!home) {
        well(id, mark, at);
        continue;
      }
      homes.add(home);
      pour(id, mark, { at, home });
    }
    for (const { guise } of homes) guise.avatar?.play("hop");
  };

  const settle = (): void => {
    for (const [id, piece] of [...pieces]) dry(id, piece);
    for (const stream of streams.values()) stream.remove();
    streams.clear();
    for (const { blot } of marks.values()) setWet(blot, false);
    stage.pool([]);
  };

  const send = (before: Marks): void => {
    marks = read();
    if (Clock.reduced()) {
      settle();
      return;
    }
    for (const [id, stream] of streams) {
      const mark = marks.get(id);
      if (!mark || !isSameSpot(mark.spot, stream.to)) stream.cut(now);
    }
    const arriving: [string, Mark][] = [];
    for (const [id, mark] of marks) {
      const was = before.get(id);
      const isDry = !pieces.has(id);
      if (streams.get(id)?.isCut === false && isDry) continue;
      if (was?.isThere && isDry && isSameSpot(was.spot, mark.spot)) continue;
      const piece = was?.isThere ? lift(id, was) : pieces.get(id);
      if (!piece) {
        arriving.push([id, mark]);
        continue;
      }
      setWet(mark.blot, true);
      piece.guise.become(lookOf(mark.blot), now);
      piece.aim(mark.spot);
    }
    leave([...before].filter(([id, { isThere }]) => isThere && !marks.has(id)));
    arrive(arriving);
    draw();
    if (!handle && pieces.size + streams.size) handle = requestAnimationFrame(tick);
  };

  /** A blot is followed for as long as it is ink, since the page under it may still be settling. */
  const follow = (): void => {
    for (const [id, mark] of marks) {
      const piece = pieces.get(id);
      if (!piece) continue;
      if (mark.blot.element.isConnected) {
        mark.spot = spotOf(mark.blot, stage);
        piece.aim(mark.spot);
        continue;
      }
      marks.delete(id);
      piece.shrink(now);
    }
  };
  const draw = (): void => {
    const inks: Ink[] = [];
    for (const stream of streams.values()) stream.draw(now, inks);
    for (const piece of pieces.values()) piece.draw(now, inks);
    stage.pool(inks);
  };
  const runStreams = (): void => {
    for (const [id, stream] of streams) {
      if (now >= stream.land && !stream.isCut && !pieces.has(id)) land(id, stream);
      if (!stream.isOver(now)) continue;
      stream.remove();
      streams.delete(id);
    }
  };
  const dryAll = (): void => {
    const isMoving = document.documentElement.dataset.spaceMoving === "true";
    const homes = new Set([...pieces.values()].map(({ phase }) => phase.kind === "waits" && phase.home()));
    for (const [id, piece] of [...pieces])
      if (piece.phase.kind === "gone" || (!isMoving && !homes.has(piece) && piece.isStill(now))) dry(id, piece);
  };

  /** Runs on its own clock, so a slow frame never skips ahead, and dries before it draws, or the last ink would cover the page. */
  const tick = (time: number): void => {
    const seconds = Math.min((time - (last ?? time - 1000 / 60)) / 1000, SLOWEST);
    [last, now] = [time, now + seconds];
    stage.fit();
    follow();
    watch(root, { now, pieces: pieces.values(), streams: streams.values() });
    runStreams();
    for (const piece of [...pieces.values()]) piece.step(now, seconds);
    dryAll();
    draw();
    handle = pieces.size + streams.size ? requestAnimationFrame(tick) : 0;
    if (!handle) last = undefined;
  };

  const onScroll = (): void => {
    for (const [id, mark] of marks) {
      const piece = pieces.get(id);
      if (!piece) continue;
      const { x, y } = mark.spot;
      mark.spot = spotOf(mark.blot, stage);
      piece.shift(mark.spot.x - x, mark.spot.y - y);
    }
  };
  addEventListener("scroll", onScroll, { capture: true, passive: true });

  const follower = {
    lift: () => {
      marks = read();
      for (const [id, mark] of marks) if (mark.isThere) lift(id, mark);
      draw();
    },
    look: () => {
      const before = read();
      for (const mark of before.values()) if (!isWet(mark.blot)) mark.look = lookOf(mark.blot);
      return () => send(before);
    },
  };
  followers.add(follower);

  return () => {
    followers.delete(follower);
    removeEventListener("scroll", onScroll, { capture: true });
    cancelAnimationFrame(handle);
  };
};
