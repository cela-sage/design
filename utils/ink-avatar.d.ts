/** Types for ink-avatar.js: the framework-free <ink-avatar> element and the window.InkAvatar helpers. */
export type InkAvatarState = 'idle' | 'working' | 'thinking' | 'needs' | 'blocked' | 'done' | 'error';
export type InkAvatarRank = 'chief' | 'project' | 'aide' | 'lead' | 'member';
export type InkAvatarShape =
  | 'tile' | 'sprout' | 'seedling'
  | 'hex' | 'shield' | 'drop' | 'pill' | 'clover' | 'ball' | 'egg' | 'bean' | 'triangle' | 'loaf' | 'pebble'
  | InkAvatarHead;
/** The low heads, which have room on top for what a lead wears. */
export type InkAvatarHead =
  | 'bell' | 'bowl' | 'bucket' | 'bun' | 'capsule' | 'cloud' | 'club' | 'cog' | 'crest' | 'dome' | 'flower' | 'gem'
  | 'ghost' | 'leaf' | 'nut' | 'orb' | 'peak' | 'plus' | 'puck' | 'slant' | 'spool' | 'star' | 'stool' | 'wedge';
export type InkAvatarEyes =
  | 'round' | 'tall' | 'square' | 'half' | 'band' | 'bead' | 'one' | 'odd' | 'keen' | 'kind' | 'specs';
export type InkAvatarColor =
  | 'amber' | 'lime' | 'teal' | 'sky' | 'iris' | 'violet' | 'pink' | 'lemon' | 'mint' | 'cobalt' | 'orchid' | 'clay'
  | 'ink';
/** The main colour of a project's logo, as six hex digits. */
export type InkAvatarLogo = `#${string}`;
export type InkAvatarGesture = 'nod' | 'hop' | 'shake' | 'spin';
/** What an avatar looks at: the pointer, a CSS selector, an element, or a point in viewport pixels. */
export type InkAvatarTarget = 'pointer' | string | Element | { x: number; y: number } | null;
/** How a face stands: the head in degrees, the lid from 0 to 1, and in its 32 units how far the body is lifted. */
export interface InkAvatarPose { dy: number; lid: number; pitch: number; sq: number; tilt: number; yaw: number }
export interface InkAvatarLook { shape: InkAvatarShape; eyes: InkAvatarEyes; color: InkAvatarColor | InkAvatarLogo; wear?: string }
/** One shape of what a lead wears, whose fill and stroke are `body`, `object`, `detail`, `dark` or `none`. The `body` is the head it is part of, its `eyes` is how far down the eyes sit, and its `lenses` puts a monocle (1) or glasses (2) on them. */
export interface InkAvatarPart { tag: 'circle' | 'ellipse' | 'line' | 'path' | 'polygon' | 'rect'; at: Record<string, string> }
/** `leaf` stands above the body's 32 units, one flat fill. `middle` is how far down the face's middle is and `lift` how far the eyes sit above it. `wear` is how far right and down an object moves to stand on this body, and `lenses` how far each lens stands from the middle of the face. The rig has what one leaves out. */
export interface InkAvatarSilhouette {
  path: string;
  leaf?: string;
  face: [number, number];
  base: number;
  lenses?: number[];
  lift?: number;
  middle?: number;
  wear?: [number, number];
}
export interface InkAvatarWhite { circle?: number; rect?: [number, number, number]; path?: string }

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
  /** What a face that rests moves for: coming from a state with other news, or none. */
  news?: string;
  body?: 'danger';
  still?: { yaw?: number; pitch?: number; tilt?: number; sq?: number };
  /** Gestures only: how long it lasts. */
  length?: number;
}
export interface InkAvatarSpec {
  name: string;
  version: number;
  salt: string;
  silhouettes: Record<string, InkAvatarSilhouette>;
  /** `joined` is one white for both pupils, `single` is one eye, `other` is a right eye of its own and `mirror` flips the right one. */
  eyes: Record<string, {
    offset: number; white: InkAvatarWhite; pupil: number; pupilY?: number;
    joined?: boolean; single?: boolean; mirror?: boolean; other?: { white: InkAvatarWhite; pupil: number };
  }>;
  glyphs: Record<string, string>;
  /** What a lead can wear by name, each as markup in the words `body`, `object`, `detail` and `dark`. */
  objects: Record<string, string>;
  colors: Record<string, { dark: string; light: string }>;
  roles: Record<string, { silhouettes: string[]; eyes?: string[]; colors?: string[] }>;
  rig: { edge: number; eyeLift: number; lean: number; lens: number; pupilLead: number; squashWidth: number; wear: number; [part: string]: unknown };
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
  color: InkAvatarColor | InkAvatarLogo | null;
  /** What a lead wears: a name in the spec's objects, or markup of plain shapes in the words `body`, `object`, `detail` and `dark`. */
  wear: string | null;
  /** Only matters without Ink's tokens on the page: which fallback colours to use. */
  theme: 'dark' | 'light' | null;
  /** Shown as a tooltip: what the agent is doing. */
  activity: string | null;
  /** Body in ink whatever its colour (print, one-bit displays). */
  mono: boolean;
  /** Not running: its own colour, eyes shut, still. Needs you keeps its ring. */
  asleep: boolean;
  /** false holds the still pose of the state, or the one pose at rest where `InkAvatar.rests` is on. */
  animated: boolean;
  get follow(): InkAvatarTarget;
  /** Undefined goes back to what its attribute says. */
  set follow(value: InkAvatarTarget | undefined);
  /** The face this avatar ended up with. */
  readonly look: InkAvatarLook | null;
  pose: InkAvatarPose | null;
  readonly body: SVGPathElement | null;
  readonly leaf: SVGPathElement | null;
  /** What lies inside the edge of the Chief of Staff's body. Every other body is one flat fill. */
  readonly skin: SVGPathElement | null;
  /** The object it wears. */
  readonly worn: SVGGElement | null;
  readonly features: SVGGElement[];
  /** Play a one-shot gesture over the current state. */
  play(gesture: InkAvatarGesture | string): this;
}

export interface InkAvatarApi {
  version: string;
  readonly spec: InkAvatarSpec;
  /** The face a name gets. */
  look(name: string, rank?: InkAvatarRank): InkAvatarLook;
  /** The colour a face is drawn in, as CSS. The Chief of Staff's has none. */
  hue(color: InkAvatarColor | InkAvatarLogo): string | undefined;
  /** The colour of the leaves on a face in this colour, as CSS. The Chief of Staff's has none. */
  leaf(color: InkAvatarColor | InkAvatarLogo): string | undefined;
  /** The shapes of an object by its name, or of a drawing, with anything that is not a plain shape left out. */
  parts(wear?: string): InkAvatarPart[];
  /** The head an agent has: the body of what it wears, where that is drawn with one, or else the silhouette of its shape. */
  head(shape: string, wear?: string): InkAvatarSilhouette | undefined;
  states(): string[];
  /** Off at first. On, every face on the page looks ahead and holds still, moves for about 2 seconds when its agent starts, needs the user, fails or is done, and eases back. A face that follows something moves all the time. */
  rests: boolean;
  /** Swap the spec at run time; every avatar on the page redraws. */
  use(spec: InkAvatarSpec): void;
  Element: { new (): InkAvatarElement };
}

declare global {
  var InkAvatar: InkAvatarApi;
  interface Window { InkAvatar: InkAvatarApi }
  interface HTMLElementTagNameMap { 'ink-avatar': InkAvatarElement }
}
