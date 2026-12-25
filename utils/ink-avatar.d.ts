/** Types for ink-avatar.js: the framework-free <ink-avatar> element and the window.InkAvatar helpers. */
export type InkAvatarState = 'idle' | 'working' | 'thinking' | 'needs' | 'blocked' | 'done' | 'error';
export type InkAvatarRank = 'chief' | 'aide' | 'lead' | 'member';
export type InkAvatarShape = 'tile' | 'hex' | 'shield' | 'drop' | 'pill' | 'clover' | 'sprout';
export type InkAvatarEyes = 'round' | 'tall' | 'square' | 'half' | 'band';
export type InkAvatarColor = 'amber' | 'lime' | 'teal' | 'sky' | 'iris' | 'violet' | 'pink' | 'ink';
export type InkAvatarGesture = 'nod' | 'hop' | 'shake' | 'spin';
/** What an avatar looks at: the pointer, a CSS selector, an element, or a point in viewport pixels. */
export type InkAvatarTarget = 'pointer' | string | Element | { x: number; y: number } | null;
/** How a face stands: the head in degrees, the lid from 0 to 1, and in its 32 units how far the body is lifted. */
export interface InkAvatarPose { dy: number; lid: number; pitch: number; sq: number; tilt: number; yaw: number }
export interface InkAvatarLook { shape: InkAvatarShape; eyes: InkAvatarEyes; color: InkAvatarColor }

/** One state or gesture: head keys are held until the next one (pose to pose). Times are seconds. */
export interface InkAvatarMotion {
  about?: string;
  label?: string;
  /** Loop length. Without it the motion plays once and holds. */
  loop?: number;
  /** Start each agent at its own point in the loop. */
  stagger?: boolean;
  /** Flip left and right for half of the agents. */
  mirror?: boolean;
  /** [time, yaw, pitch, tilt?] in degrees. */
  head?: Array<[number, number, number, number?]>;
  /** [time, duration]. */
  blinks?: Array<[number, number]>;
  /** [time, depth]: a quick squash that decays. */
  taps?: Array<[number, number]>;
  /** [time, height]: gather, rise, fall, land, settle. */
  hops?: Array<[number, number]>;
  spin?: { at: number; over: number; turns: number };
  shake?: { depth: number; rate: number; over: number };
  sag?: { squash: number; tilt: number; over: number };
  breath?: number;
  breathAfter?: number;
  lid?: number;
  slump?: number;
  ring?: boolean;
  face?: 'arc' | 'cross' | 'shut';
  body?: 'danger';
  still?: { yaw?: number; pitch?: number; tilt?: number; sq?: number };
  /** Gestures only: how long it lasts. */
  length?: number;
}
export interface InkAvatarSpec {
  name: string;
  version: number;
  salt: string;
  /** `leaf` stands above the body's 32 units, flat in the colour of its edge. */
  silhouettes: Record<string, { path: string; leaf?: string; face: [number, number]; base: number }>;
  eyes: Record<string, { offset: number; white: { circle?: number; rect?: [number, number, number]; path?: string }; pupil: number; pupilY?: number; joined?: boolean }>;
  glyphs: Record<string, string>;
  colors: Record<string, { dark: string; light: string }>;
  roles: Record<string, { silhouettes: string[]; eyes?: string[]; colors?: string[] }>;
  rig: { edge: number; eyeLift: number; lean: number; pupilLead: number; squashWidth: number; [part: string]: unknown };
  states: Record<string, InkAvatarMotion>;
  gestures: Record<string, InkAvatarMotion>;
  /** Presence, not a state: its own colour, eyes shut and still, for an agent that is not running. */
  asleep?: InkAvatarMotion;
}

export interface InkAvatarElement extends HTMLElement {
  name: string | null;
  rank: InkAvatarRank | null;
  state: InkAvatarState | null;
  size: string | number | null;
  shape: InkAvatarShape | null;
  eyes: InkAvatarEyes | null;
  color: InkAvatarColor | null;
  /** Only matters without Ink's tokens on the page: which fallback colours to use. */
  theme: 'dark' | 'light' | null;
  /** Shown as a tooltip: what the agent is doing. */
  activity: string | null;
  /** Body in ink whatever its colour (print, one-bit displays). */
  mono: boolean;
  /** Not running: its own colour, eyes shut, still. Needs you keeps its ring. */
  asleep: boolean;
  /** false holds the still pose of the state. */
  animated: boolean;
  get follow(): InkAvatarTarget;
  /** Undefined goes back to what its attribute says. */
  set follow(value: InkAvatarTarget | undefined);
  /** The face this avatar ended up with. */
  readonly look: InkAvatarLook | null;
  pose: InkAvatarPose | null;
  readonly body: SVGPathElement | null;
  /** What lies inside the edge of the Chief of Staff's body. Every other body is one flat fill. */
  readonly skin: SVGPathElement | null;
  readonly features: SVGGElement[];
  /** Play a one-shot gesture over the current state. */
  play(gesture: InkAvatarGesture | string): this;
}

export interface InkAvatarApi {
  version: string;
  readonly spec: InkAvatarSpec;
  /** The face a name gets. */
  look(name: string, rank?: InkAvatarRank): InkAvatarLook;
  /** Deal faces to a whole team: no two teammates share a colour until all are out. */
  deal(agents: Array<{ rank?: InkAvatarRank; role?: InkAvatarRank }>, seed?: string | number): InkAvatarLook[];
  states(): string[];
  /** Swap the spec at run time; every avatar on the page redraws. */
  use(spec: InkAvatarSpec): void;
  Element: { new (): InkAvatarElement };
}

declare global {
  interface Window { InkAvatar: InkAvatarApi }
  interface HTMLElementTagNameMap { 'ink-avatar': InkAvatarElement }
}
