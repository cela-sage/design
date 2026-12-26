import { onBeforeUnmount, onMounted, ref, type Ref } from "vue";

export interface Playback {
  hasSound: Ref<boolean>;
  isPlaying: Ref<boolean>;
  isWaiting: Ref<boolean>;
  length: Ref<number>;
  /** How far the file has come in, in seconds, from where the film is. */
  loaded: Ref<number>;
  now: Ref<number>;
  seek: (seconds: number) => void;
  start: () => void;
  toggle: () => void;
  toggleSound: () => void;
}

const loadedOf = ({ buffered, currentTime }: HTMLVideoElement): number => {
  const parts = Array.from({ length: buffered.length }, (_, index) => index);
  const part = parts.find((index) => buffered.start(index) <= currentTime && currentTime <= buffered.end(index));
  return part === undefined ? currentTime : buffered.end(part);
};

const EVENTS = [
  "canplay",
  "durationchange",
  "ended",
  "pause",
  "play",
  "playing",
  "progress",
  "seeked",
  "seeking",
  "timeupdate",
  "volumechange",
  "waiting",
] as const;

/** A video element as state. Everything is read from the element, which the browser and the keyboard's media keys move too. */
export const usePlayback = (video: Readonly<Ref<HTMLVideoElement | null | undefined>>): Playback => {
  const hasSound = ref(false);
  const isPlaying = ref(false);
  const isWaiting = ref(false);
  const length = ref(0);
  const loaded = ref(0);
  const now = ref(0);

  const read = (): void => {
    const film = video.value;
    if (!film) return;
    hasSound.value = !film.muted && film.volume > 0;
    isPlaying.value = !film.paused && !film.ended;
    isWaiting.value = isPlaying.value && film.readyState < HTMLMediaElement.HAVE_FUTURE_DATA;
    length.value = Number.isFinite(film.duration) ? film.duration : 0;
    loaded.value = loadedOf(film);
    now.value = film.currentTime;
  };

  const seek = (seconds: number): void => {
    if (!video.value) return;
    video.value.currentTime = Math.min(length.value, Math.max(0, seconds));
    read();
  };

  // A browser that refuses to start one leaves it paused, which the play button already says.
  const start = (): void => {
    video.value?.play().catch(() => undefined);
  };

  const toggle = (): void => {
    if (isPlaying.value) video.value?.pause();
    else start();
  };

  const toggleSound = (): void => {
    if (!video.value) return;
    video.value.muted = hasSound.value;
    if (!video.value.muted && !video.value.volume) video.value.volume = 1;
  };

  let stop: (() => void) | undefined;
  onMounted(() => {
    const film = video.value;
    for (const event of EVENTS) film?.addEventListener(event, read);
    stop = () => {
      for (const event of EVENTS) film?.removeEventListener(event, read);
    };
    read();
  });
  onBeforeUnmount(() => stop?.());

  return { hasSound, isPlaying, isWaiting, length, loaded, now, seek, start, toggle, toggleSound };
};
