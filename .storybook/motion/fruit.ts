import type { Drawing } from "../../index";

import { PEAR } from "./pear";

export interface Fruit extends Drawing {
  name: string;
  say: string;
  seeds: number;
}

export const FRUITS: Fruit[] = [
  {
    cuts: "M9.4 22.6C9.4 19.6 11 17.4 13 15.8",
    name: "Pear",
    path: PEAR,
    pen: 1,
    say: "Ripe when the neck gives under a thumb.",
    seeds: 5,
  },
  {
    cuts: "M9 14.6C10.4 12.2 12.8 10.9 15.6 10.8M21 20.4h.01M18 21.4h.01M23 18h.01",
    name: "Lemon",
    path: "M1.6 16C1.6 14 3.6 13.8 5 12.4C7.6 8.8 11.4 7 16 7S24.4 8.8 27 12.4C28.4 13.8 30.4 14 30.4 16S28.4 18.2 27 19.6C24.4 23.2 20.6 25 16 25S7.6 23.2 5 19.6C3.6 18.2 1.6 18 1.6 16Z",
    pen: 1,
    say: "Heavy for its size means full of juice.",
    seeds: 3,
    turn: -25,
  },
  {
    cuts: "M16 4.6C12.4 10 12 19.6 14.8 27.6",
    name: "Plum",
    path: "M16 3.6C24 3.2 28.6 9 28.4 16.2S22.6 28.8 16 28.6S3.8 23.4 3.6 16.2S8 4 16 3.6Z",
    pen: 1,
    say: "The bloom on the skin is how it keeps.",
    seeds: 1,
  },
];

export const SEED = "M16 3C20 9 25 15 25 20.5A9 8.5 0 0 1 7 20.5C7 15 12 9 16 3Z";
