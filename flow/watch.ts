import type { Piece } from "./piece";
import type { Spot } from "./place";
import type { Stream } from "./stream";

const FAST = 160;

const liveliest = (pieces: Piece[], now: number, streams: Iterable<Stream>): Spot | undefined => {
  const falling = pieces.find(({ phase }) => phase.kind === "falls" && now >= phase.at);
  if (falling) return falling.spot;
  const pouring = [...streams].findLast(({ isCut, land, start }) => !isCut && now >= start && now < land);
  if (pouring) return pouring.to;
  const [largest] = pieces
    .filter(({ guise, speed }) => !guise.avatar && speed > FAST)
    .sort((one, other) => other.spot.size - one.spot.size);
  return largest?.spot;
};

export const watch = (
  root: HTMLElement,
  { now, pieces, streams }: { now: number; pieces: Iterable<Piece>; streams: Iterable<Stream> },
): void => {
  const all = [...pieces];
  const spot = liveliest(all, now, streams);
  const { left, top } = root.getBoundingClientRect();
  for (const { guise } of all) if (guise.avatar) guise.avatar.follow = spot && { x: left + spot.x, y: top + spot.y };
};
