import { CURVES } from "./curves";

export const clamp = (value: number, low = 0, high = 1): number => Math.min(high, Math.max(low, value));

export const mix = (from: number, to: number, share: number): number => from + (to - from) * share;

export const share = (now: number, at: number, length: number): number => clamp((now - at) / length);

const bezier = (x1: number, y1: number, x2: number, y2: number): ((x: number) => number) => {
  const curve = (a: number, b: number, t: number): number =>
    3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let low = 0;
    let high = 1;
    for (let step = 0; step < 22; step++) {
      const middle = (low + high) / 2;
      if (curve(x1, x2, middle) < x) low = middle;
      else high = middle;
    }
    return curve(y1, y2, (low + high) / 2);
  };
};

export const Ease = {
  in: bezier(...CURVES.in),
  inOut: bezier(...CURVES.inOut),
  out: bezier(...CURVES.out),
};

export const spring = (elapsed: number, { damping, hz }: { damping: number; hz: number }): number => {
  if (elapsed <= 0) return 0;
  const speed = 2 * Math.PI * hz;
  if (damping >= 1) return 1 - Math.exp(-speed * elapsed) * (1 + speed * elapsed);
  const rate = speed * Math.sqrt(1 - damping ** 2);
  const fade = Math.exp(-damping * speed * elapsed);
  return 1 - fade * (Math.cos(rate * elapsed) + ((damping * speed) / rate) * Math.sin(rate * elapsed));
};

export const ring = (elapsed: number, { decay, hz }: { decay: number; hz: number }): number =>
  elapsed <= 0 ? 0 : Math.exp(-decay * elapsed) * Math.sin(2 * Math.PI * hz * elapsed);
