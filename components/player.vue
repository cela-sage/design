<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";

import { Clock } from "../utils/clock";
import { usePlayback } from "../utils/playback";

import Button from "./button.vue";
import IconButton from "./icon-button.vue";
import Icon from "./icon.vue";
import Tooltip from "./tooltip.vue";

const { invite, label, poster, src } = defineProps<{
  /** The words on the button of a film that plays silently until it is asked for, "Watch with sound". */
  invite?: string;
  label: string;
  poster?: string;
  src: string;
}>();

const REST = 2400;
const STEP = 5;
const HALF = 0.5;

const root = useTemplateRef<HTMLElement>("root");
const video = useTemplateRef<HTMLVideoElement>("video");
const bar = useTemplateRef<HTMLElement>("bar");
const { hasSound, isPlaying, isWaiting, length, loaded, now, seek, start, toggle, toggleSound } = usePlayback(video);

const isAsked = ref(!invite);
const isAwake = ref(false);
const isFull = ref(false);
const isHeld = ref(false);
const isOverBar = ref(false);
const seed = ref<number>();
let hand = "mouse";
let timer: ReturnType<typeof setTimeout> | undefined;

const isShown = computed(() => !isAsked.value || !isPlaying.value || isAwake.value || isHeld.value || isOverBar.value);
const share = (seconds: number): number => (length.value ? seconds / length.value : 0);

const clock = (seconds: number): string => {
  const whole = Math.floor(seconds);
  const parts = [Math.floor(whole / 3600), Math.floor(whole / 60) % 60, whole % 60];
  const [hours, minutes, rest] = parts.map((part) => String(part).padStart(2, "0"));
  return parts[0] ? `${parts[0]}:${minutes}:${rest}` : `${Number(hours) * 60 + Number(minutes)}:${rest}`;
};

const rest = (): void => {
  clearTimeout(timer);
  isAwake.value = false;
};
const wake = (): void => {
  clearTimeout(timer);
  isAwake.value = true;
  timer = setTimeout(rest, REST);
};

const begin = (): void => {
  if (!video.value) return;
  seed.value = bar.value?.offsetWidth;
  isAsked.value = true;
  video.value.muted = false;
  seek(0);
  start();
  wake();
  root.value?.focus({ preventScroll: true });
};

// A finger has nothing to hover with, so its first press brings the controls and its next one puts them away.
const press = (): void => {
  if (!isAsked.value) begin();
  else if (hand === "mouse") toggle();
  else if (isShown.value) rest();
  else wake();
};

const move = ({ pointerType }: PointerEvent): void => {
  if (pointerType === "mouse") wake();
};

let goesOn = false;
const hold = (): void => {
  isHeld.value = true;
  goesOn = isPlaying.value;
  video.value?.pause();
};
const letGo = (): void => {
  if (!isHeld.value) return;
  isHeld.value = false;
  wake();
  if (goesOn) start();
};
const drag = ({ target }: Event): void => {
  if (target instanceof HTMLInputElement) seek(target.valueAsNumber);
};

// An iPhone lets only the video itself fill the screen, in its own player.
const fill = async (): Promise<void> => {
  const film = video.value;
  if (document.fullscreenElement) await document.exitFullscreen();
  else if (root.value?.requestFullscreen) await root.value.requestFullscreen();
  else if (film && "webkitEnterFullscreen" in film && typeof film.webkitEnterFullscreen === "function")
    film.webkitEnterFullscreen();
};

const KEYS: Partial<Record<string, () => void>> = {
  " ": toggle,
  ArrowLeft: () => seek(now.value - STEP),
  ArrowRight: () => seek(now.value + STEP),
  f: () => void fill(),
  k: toggle,
  m: toggleSound,
};
const key = (event: KeyboardEvent): void => {
  const act = KEYS[event.key];
  const isButton = event.key === " " && event.target instanceof HTMLButtonElement;
  if (!act || !isAsked.value || isButton || event.metaKey || event.ctrlKey || event.altKey) return;
  event.preventDefault();
  act();
  wake();
};

const onFull = (): void => {
  isFull.value = !!root.value && document.fullscreenElement === root.value;
};

// A film on a page plays while it is looked at. One that was stopped by hand stays stopped.
let isLeft = false;
const look = ([entry]: IntersectionObserverEntry[]): void => {
  if (!entry || (!isAsked.value && Clock.reduced())) return;
  if (entry.isIntersecting) {
    if (!isAsked.value || isLeft) start();
    isLeft = false;
    return;
  }
  isLeft = isPlaying.value;
  video.value?.pause();
};

let sight: IntersectionObserver | undefined;
onMounted(() => {
  document.addEventListener("fullscreenchange", onFull);
  if (!invite || !video.value) return;
  sight = new IntersectionObserver(look, { threshold: HALF });
  sight.observe(video.value);
});
onBeforeUnmount(() => {
  clearTimeout(timer);
  sight?.disconnect();
  document.removeEventListener("fullscreenchange", onFull);
});
</script>

<template>
  <div
    ref="root"
    :aria-label="label"
    :data-shown="isShown"
    class="ink-player"
    role="group"
    tabindex="-1"
    @focusin="wake"
    @keydown="key"
    @pointerdown="hand = $event.pointerType"
    @pointermove="move"
  >
    <video
      ref="video"
      :aria-label="label"
      :loop="!isAsked"
      :muted="!!invite"
      :poster="poster"
      :src="src"
      class="ink-player__film"
      playsinline
      preload="metadata"
      @click="press"
    />
    <div
      ref="bar"
      :data-open="isAsked"
      :data-grows="!!seed"
      :style="{ '--ink-seed': seed && `${seed}px` }"
      class="ink-player__bar"
      @pointerenter="isOverBar = $event.pointerType === 'mouse'"
      @pointerleave="isOverBar = false"
    >
      <Button v-if="!isAsked" size="lg" variant="primary" @click="begin">
        <Icon name="play" />
        {{ invite }}
      </Button>
      <div v-else class="ink-player__controls">
        <Tooltip kbd="Space" :label="isPlaying ? 'Pause' : 'Play'">
          <IconButton :icon="isPlaying ? 'pause' : 'play'" :label="isPlaying ? 'Pause' : 'Play'" @click="toggle" />
        </Tooltip>
        <span class="ink-player__time">{{ clock(now) }}</span>
        <span
          :data-held="isHeld"
          :style="{ '--ink-at': share(now), '--ink-loaded': share(loaded) }"
          class="ink-player__line"
        >
          <span class="ink-player__track">
            <span class="ink-player__loaded" />
            <span :class="{ 'ink-breathe': isWaiting }" class="ink-player__played" />
          </span>
          <span class="ink-player__head" />
          <input
            :aria-valuetext="`${clock(now)} of ${clock(length)}`"
            :max="length"
            :value="now"
            aria-label="Go to"
            min="0"
            step="any"
            type="range"
            @input="drag"
            @pointercancel="letGo"
            @pointerdown="hold"
            @pointerup="letGo"
          />
        </span>
        <span class="ink-player__time ink-player__time--whole">{{ clock(length) }}</span>
        <Tooltip kbd="M" :label="hasSound ? 'Sound off' : 'Sound on'">
          <IconButton
            :icon="hasSound ? 'volume' : 'volumeOff'"
            :label="hasSound ? 'Sound off' : 'Sound on'"
            @click="toggleSound"
          />
        </Tooltip>
        <Tooltip kbd="F" :label="isFull ? 'Leave full screen' : 'Full screen'">
          <IconButton
            :icon="isFull ? 'minimize' : 'maximize'"
            :label="isFull ? 'Leave full screen' : 'Full screen'"
            @click="fill"
          />
        </Tooltip>
      </div>
    </div>
  </div>
</template>

<style scoped>
:where(.ink-player) {
  border-radius: var(--radius-xl);
}
.ink-player {
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  background: var(--canvas);
  outline: none;
}
.ink-player[data-shown="false"] {
  cursor: none;
}
.ink-player__film {
  display: block;
  width: 100%;
  aspect-ratio: auto 16 / 9;
}
.ink-player:fullscreen {
  border-radius: 0;
}
.ink-player:fullscreen > .ink-player__film {
  height: 100%;
  object-fit: contain;
}
.ink-player__bar {
  position: absolute;
  bottom: var(--space-4);
  left: 50%;
  translate: -50%;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-float);
  transition:
    opacity var(--duration-base) var(--ease-out),
    translate var(--duration-base) var(--ease-out);
}
.ink-player__bar[data-open="true"] {
  --ink-fill: var(--line);
  box-sizing: border-box;
  width: min(var(--column-width), 100% - 2 * var(--space-4));
  height: calc(var(--control-md) + 2 * var(--space-2));
  overflow: clip;
  background: var(--surface-raised);
}
.ink-player[data-shown="false"] > .ink-player__bar {
  opacity: 0;
  translate: -50% var(--space-2);
  pointer-events: none;
}
.ink-player__controls {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 100%;
  padding-inline: var(--space-2);
  user-select: none;
}
.ink-player__time {
  flex: none;
  min-width: 4ch;
  color: var(--ink);
  font-size: 13px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.ink-player__time--whole {
  color: var(--ink-tertiary);
  text-align: left;
}

/* The head keeps inside the line at both ends, where a range input stops its own. */
.ink-player__line {
  --ink-head: 12px;
  --ink-x: calc(var(--ink-at) * (100% - var(--ink-head)));
  position: relative;
  flex: 1;
  min-width: 0;
  height: var(--control-md);
  margin-inline: var(--space-1);
}
.ink-player__track {
  position: absolute;
  inset: calc(50% - 2px) 0;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: color-mix(in srgb, var(--ink) 16%, transparent);
}
.ink-player__loaded,
.ink-player__played {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: inherit;
}
.ink-player__loaded {
  width: calc(var(--ink-loaded) * 100%);
  background: color-mix(in srgb, var(--ink) 16%, transparent);
}
.ink-player__played {
  width: calc(var(--ink-x) + var(--ink-head) / 2);
  background: var(--ink);
}
.ink-player__head {
  position: absolute;
  top: calc(50% - var(--ink-head) / 2);
  left: var(--ink-x);
  width: var(--ink-head);
  height: var(--ink-head);
  border-radius: var(--radius-full);
  background: var(--ink);
}

/* The browser says where a film is four times a second, so the line moves on between two of them. */
.ink-player__line[data-held="false"] > .ink-player__head,
.ink-player__line[data-held="false"] .ink-player__played {
  transition:
    left 250ms linear,
    width 250ms linear,
    scale var(--duration-quick) var(--ease-out);
}
.ink-player__line[data-held="true"] > .ink-player__head {
  scale: 1.25;
}
.ink-player__line > input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.ink-player__line:has(> input:focus-visible) > .ink-player__track {
  outline: 2px solid var(--focus-ring);
  outline-offset: 4px;
}

@media (hover: hover) and (pointer: fine) {
  .ink-player__line:hover > .ink-player__head {
    scale: 1.25;
  }
}
@media (pointer: coarse) {
  .ink-player__bar {
    --control-md: var(--control-lg);
  }
}
@container (width < 480px) {
  .ink-player__bar {
    bottom: var(--space-2);
  }
  .ink-player__bar[data-open="true"] {
    width: calc(100% - 2 * var(--space-2));
    height: calc(var(--control-md) + 2 * var(--space-1));
  }
  .ink-player__controls {
    gap: var(--space-1);
    padding-inline: var(--space-1);
  }
  .ink-player__time--whole {
    display: none;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .ink-player__bar[data-grows="true"] {
    animation: ink-player-grow var(--duration-slow) var(--ease-out);
  }
  .ink-player__bar[data-grows="true"] > .ink-player__controls {
    animation: ink-player-fill var(--duration-slow) var(--ease-in-out);
  }
}
@keyframes ink-player-grow {
  from {
    width: var(--ink-seed);
    height: var(--control-lg);
    background: var(--invert);
  }
}
@keyframes ink-player-fill {
  from {
    opacity: 0;
  }
}
</style>
