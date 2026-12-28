import "./ink-avatar.js";

import type {
  InkAvatarColor,
  InkAvatarEyes,
  InkAvatarLogo,
  InkAvatarLook,
  InkAvatarRank,
  InkAvatarShape,
  InkAvatarState,
} from "./ink-avatar";

export interface Agent {
  color?: Agent.Color;
  eyes?: Agent.Eyes;
  name: string;
  rank?: Agent.Rank;
  shape?: Agent.Shape;
  state?: Agent.State;
  /** What a lead wears: an object of Ink's by its name, or a drawing as its markup. */
  wear?: string;
}

export namespace Agent {
  export type Color = InkAvatarColor | InkAvatarLogo;
  export type Eyes = InkAvatarEyes;
  export type Look = InkAvatarLook;
  export type Rank = InkAvatarRank;
  export type Shape = InkAvatarShape;
  export type State = InkAvatarState;
  /** A state as one mark at the end of a row, plus Unread: a flag on a thread, not a state. */
  export type Mark = InkAvatarState | "unread";
}

const LABEL: Record<Agent.State, string> = {
  blocked: "Blocked",
  done: "Done",
  error: "Failed",
  idle: "Idle",
  needs: "Needs you",
  thinking: "Thinking",
  working: "Working",
};

const body = (color?: Agent.Color): string | undefined => color && InkAvatar.hue(color);

// A pale logo's marks would vanish on a light ground, so they go darker there. The Chief of Staff has no colour, and so no marks of its own.
const hue = (color?: Agent.Color): string | undefined => {
  const drawn = body(color);
  return color?.startsWith("#") ? `light-dark(oklab(from ${drawn} min(l, 0.58) a b), ${drawn})` : drawn;
};

// Working and Thinking are the two live states, the ones that carry the agent's colour.
const isLive = (state: Agent.State): boolean => state === "working" || state === "thinking";

export const Agent = {
  LABEL,
  body,
  hue,
  isLive,
  /** The colour an agent's face is drawn in, so its live marks can match it. */
  colorOf: ({ color, name, rank }: Agent): Agent.Color => color ?? window.InkAvatar.look(name, rank).color,
  face: ({ color, eyes, name, rank, shape, state, wear }: Agent): Agent => ({
    color,
    eyes,
    name,
    rank,
    shape,
    state,
    wear,
  }),
};
