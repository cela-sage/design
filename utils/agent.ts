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
}

export namespace Agent {
  export type Color = InkAvatarColor;
  export type Eyes = InkAvatarEyes;
  export type Look = InkAvatarLook;
  export type Rank = InkAvatarRank;
  export type Shape = InkAvatarShape;
  export type State = InkAvatarState;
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

export const Agent = {
  LABEL,
  deal: (agents: { rank?: Agent.Rank }[], seed?: number | string): Agent.Look[] => window.InkAvatar.deal(agents, seed),
  face: ({ color, eyes, name, rank, shape, state }: Agent): Agent => ({ color, eyes, name, rank, shape, state }),
};
