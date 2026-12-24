export interface Feel {
  damping: number;
  hz: number;
}

export interface Sprung {
  feel: Feel;
  isStill: (near: number) => boolean;
  snap: (to: number) => void;
  speed: number;
  step: (seconds: number) => void;
  to: number;
  value: number;
}

const STEP = 1 / 240;

/** `spring` starts from rest every time. This one keeps its speed, so it can be sent somewhere else half way. */
export const sprung = (start: number, feel: Feel): Sprung => {
  const self: Sprung = {
    feel,
    isStill: (near) => Math.abs(self.to - self.value) < near && Math.abs(self.speed) < near * 12,
    snap: (to) => {
      [self.to, self.value, self.speed] = [to, to, 0];
    },
    speed: 0,
    step: (seconds) => {
      const pull = 2 * Math.PI * self.feel.hz;
      for (let left = seconds; left > 0; left -= STEP) {
        const slice = Math.min(STEP, left);
        self.speed += (pull ** 2 * (self.to - self.value) - 2 * self.feel.damping * pull * self.speed) * slice;
        self.value += self.speed * slice;
      }
    },
    to: start,
    value: start,
  };
  return self;
};
