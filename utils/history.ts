import { computed, shallowRef, type ComputedRef, type ShallowRef } from "vue";

export interface History<T> {
  amend: (value: T) => void;
  canRedo: ComputedRef<boolean>;
  canUndo: ComputedRef<boolean>;
  now: Readonly<ShallowRef<T>>;
  redo: () => void;
  undo: () => void;
  write: (value: T, run?: string) => void;
}

const RUN_MS = 900;

export const isSame = <T>(one: T, other: T): boolean => JSON.stringify(one) === JSON.stringify(other);

const without = <T>(steps: T[], value: T): T[] => (isSame(steps.at(-1), value) ? steps.slice(0, -1) : steps);

// Undo and redo over a value: writes that share a run and follow each other closely are one step, and an amend is none.
export const useHistory = <T>(start: T): History<T> => {
  const now = shallowRef(start);
  const past = shallowRef<T[]>([]);
  const next = shallowRef<T[]>([]);
  let last = { at: 0, run: "" };

  const write = (value: T, run = ""): void => {
    const at = Date.now();
    const isRunning = !!run && run === last.run && at - last.at < RUN_MS;
    last = { at, run };
    if (isSame(value, now.value)) return;
    if (!isRunning) past.value = [...past.value, now.value];
    next.value = [];
    now.value = value;
  };

  const amend = (value: T): void => {
    past.value = without(past.value, value);
    next.value = without(next.value, value);
    now.value = value;
  };

  const step = (from: ShallowRef<T[]>, to: ShallowRef<T[]>): void => {
    const [value] = from.value.slice(-1);
    if (value === undefined) return;
    to.value = [...to.value, now.value];
    from.value = from.value.slice(0, -1);
    now.value = value;
    last = { at: 0, run: "" };
  };

  return {
    amend,
    canRedo: computed(() => next.value.length > 0),
    canUndo: computed(() => past.value.length > 0),
    now,
    redo: () => step(next, past),
    undo: () => step(past, next),
    write,
  };
};
