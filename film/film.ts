export interface Film {
  /** Seconds until everything the person can press is there. */
  length: number;
  render: (now: number) => void;
}
