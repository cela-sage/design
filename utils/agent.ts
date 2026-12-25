import "./ink-avatar.js";

import type {
  InkAvatarColor,
  InkAvatarEyes,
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
  export type Color = InkAvatarColor;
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

// An agent's colour as a value, for the live marks that carry it. The Chief of Staff is ink, a pale face with no colour of its own, so it has none.
const hue = (color?: Agent.Color): string | undefined =>
  color && color !== "ink" ? `var(--agent-${color})` : undefined;

// Working and Thinking are the two live states, the ones that carry the agent's colour.
const isLive = (state: Agent.State): boolean => state === "working" || state === "thinking";

export const Agent = {
  LABEL,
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
