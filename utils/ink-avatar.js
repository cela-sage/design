/*! ink-avatar 2.0 | a flat silhouette with a face on an implied sphere | framework-free custom element
    The character and its motion are data (the spec just below). This file only interprets that data.
    Use: <ink-avatar name="Wren" rank="member" state="working" size="32"></ink-avatar>
    The code is MIT. The faces it draws are all rights reserved, as BRAND.md in cela-sage/design says. */
(function (root) {
  'use strict';

  var SPEC = {
    "name": "ink-avatar",
    "version": 2,
    "about": "The whole character and its motion, as data. The runtime only interprets this file: change a number here and every platform changes with it.",
    "salt": "ink6206",
    "silhouettes": {
      "tile": {
        "path": "M8 0h16a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z",
        "face": [
          15,
          15
        ],
        "base": 32
      },
      "hex": {
        "path": "M13.4 1.5Q16 0 18.6 1.5L27.26 6.5Q29.86 8 29.86 11V21Q29.86 24 27.26 25.5L18.6 30.5Q16 32 13.4 30.5L4.74 25.5Q2.14 24 2.14 21V11Q2.14 8 4.74 6.5z",
        "face": [
          13,
          14
        ],
        "base": 32
      },
      "shield": {
        "path": "M6 0H26A6 6 0 0 1 32 6V16Q32 26 18.5 31.2Q16 32.2 13.5 31.2Q0 26 0 16V6A6 6 0 0 1 6 0z",
        "face": [
          15,
          13.5
        ],
        "base": 31.8
      },
      "drop": {
        "path": "M16 0h13a3 3 0 0 1 3 3v13a16 16 0 0 1-32 0A16 16 0 0 1 16 0z",
        "face": [
          15,
          15
        ],
        "base": 32
      },
      "pill": {
        "path": "M11 5h10a11 11 0 0 1 0 22H11a11 11 0 0 1 0-22z",
        "face": [
          15,
          9.5
        ],
        "base": 27
      },
      "clover": {
        "path": "M16 0a8 8 0 0 1 8 8a8 8 0 0 1 0 16a8 8 0 0 1-16 0a8 8 0 0 1 0-16a8 8 0 0 1 8-8z",
        "face": [
          12.5,
          12.5
        ],
        "base": 32
      },
      "ball": {
        "path": "M16 2.6a14.4 14.4 0 0 1 0 28.8a14.4 14.4 0 0 1 0-28.8z",
        "face": [
          14,
          13
        ],
        "lift": 0.6,
        "base": 31.4
      },
      "egg": {
        "path": "M16 1.6C24.4 1.6 30 11.6 30 19.4C30 26.6 24 31 16 31C8 31 2 26.6 2 19.4C2 11.6 7.6 1.6 16 1.6z",
        "face": [
          14,
          13
        ],
        "lift": -0.9,
        "base": 31
      },
      "bean": {
        "path": "M9 4C15 2.6 18 6.6 23 6.2C29 6 31.8 11 31.4 17.4C31 25 25.6 28.8 17 28.8C7.6 28.8 .8 24.6 .6 16.4C.5 10 3.6 5.2 9 4z",
        "face": [
          14,
          13
        ],
        "lift": -0.9,
        "base": 28.8
      },
      "triangle": {
        "path": "M22.39 7.97L28.51 18.47A7.4 7.4 0 0 1 22.12 29.6H9.88A7.4 7.4 0 0 1 3.49 18.47L9.61 7.97A7.4 7.4 0 0 1 22.39 7.97z",
        "face": [
          12,
          13
        ],
        "lift": -3.8,
        "base": 29.6
      },
      "loaf": {
        "path": "M16 4C25.2 4 31.6 9 31.6 15.2C31.6 16.8 31.3 17.9 30.8 18.9C31.3 19.8 31.6 20.7 31.6 21.8A6 6 0 0 1 25.6 27.8H6.4A6 6 0 0 1 .4 21.8C.4 20.7 .7 19.8 1.2 18.9C.7 17.9 .4 16.8 .4 15.2C.4 9 6.8 4 16 4z",
        "face": [
          14,
          13
        ],
        "lift": -0.6,
        "base": 27.8
      },
      "pebble": {
        "path": "M14 2C22 .6 29.6 6 30.6 14C31.6 22 28 30 18.6 30.6C9 31.2 2 27 1.4 18.4C.8 10 5.4 3.6 14 2z",
        "face": [
          14,
          13
        ],
        "lift": 0.4,
        "base": 30.6
      },
      "sprout": {
        "path": "M7 4.5h18a7 7 0 0 1 7 7v9a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7v-9a7 7 0 0 1 7-7z",
        "leaf": "M14.8 5.6V3.4C14.8-1.6 18.4-4.6 25.2-4.6Q26.4-4.6 26.3-3.4C25.9 1.4 22.6 3.8 17.8 3.6V5.6z",
        "face": [
          15,
          11
        ],
        "base": 27.5
      },
      "seedling": {
        "path": "M7 6h18a7 7 0 0 1 7 7v11a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7v-11a7 7 0 0 1 7-7z",
        "leaf": "M14.5 7V3.6C9.6 3.8 6.2 1.6 5.7-3.2Q5.6-4.4 6.8-4.4C12-4.4 15-2.6 16 .8C17-2.6 20-4.4 25.2-4.4Q26.4-4.4 26.3-3.2C25.8 1.6 22.4 3.8 17.5 3.6V7z",
        "face": [
          15,
          11
        ],
        "middle": 17,
        "lift": 2.5,
        "base": 31
      },
      "bell": {
        "path": "M4.92 10.53A7 7 0 0 1 11.64 5.5L20.36 5.5A7 7 0 0 1 27.08 10.53L30.92 23.59A5 5 0 0 1 26.12 30L5.88 30A5 5 0 0 1 1.08 23.59z",
        "face": [
          14,
          11
        ],
        "lift": -3,
        "wear": [
          0,
          -8.5
        ],
        "base": 30
      },
      "bowl": {
        "path": "M4 5.5H28A4 4 0 0 1 32 9.5V15.5A16 15 0 0 1 0 15.5V9.5A4 4 0 0 1 4 5.5z",
        "face": [
          15,
          11
        ],
        "lift": 0.6,
        "wear": [
          0,
          -8.5
        ],
        "base": 30.5
      },
      "bucket": {
        "path": "M0.8 11.61A5 5 0 0 1 5.67 5.5L26.33 5.5A5 5 0 0 1 31.2 11.61L27.89 26.11A5 5 0 0 1 23.01 30L8.99 30A5 5 0 0 1 4.11 26.11z",
        "face": [
          14,
          11
        ],
        "lift": -0.4,
        "wear": [
          0,
          -8.5
        ],
        "base": 30
      },
      "bun": {
        "path": "M9.4 6.4C15 4.4 18 8.2 23 7.6C29 7 32 12 31.6 17.8C31 25.4 25.6 29.6 17 29.6C7.4 29.6 .6 25.6 .4 17.8C.3 12 4 7.6 9.4 6.4z",
        "face": [
          14,
          11
        ],
        "lift": -2,
        "wear": [
          0,
          -7.5
        ],
        "base": 29.6
      },
      "capsule": {
        "path": "M16 4.4A12 12 0 0 1 28 16.4V19.6A12 12 0 0 1 4 19.6V16.4A12 12 0 0 1 16 4.4z",
        "face": [
          12,
          12
        ],
        "lift": 0,
        "wear": [
          0,
          -8.1
        ],
        "base": 31.6
      },
      "cloud": {
        "path": "M16 4.4C20.6 4.4 24 7 25.2 10.8C29.4 11 32 13.8 32 17.4C32 19 31.6 20.2 30.8 21.2A5 5 0 0 1 27 29.8H5A5 5 0 0 1 1.2 21.2C.4 20.2 0 19 0 17.4C0 13.8 2.6 11 6.8 10.8C8 7 11.4 4.4 16 4.4z",
        "face": [
          14,
          11
        ],
        "lift": -3,
        "wear": [
          0,
          -8.1
        ],
        "base": 29.8
      },
      "club": {
        "path": "M16 3.6a7.2 7.2 0 0 1 7.2 7a7.2 7.2 0 0 1 1 14.2a7.2 7.2 0 0 1-0.6 0a7.6 7.2 0 0 1-15.2 0a7.2 7.2 0 0 1-.6 0a7.2 7.2 0 0 1 1-14.2a7.2 7.2 0 0 1 7.2-7z",
        "face": [
          12.5,
          11
        ],
        "lift": -1.6,
        "wear": [
          0,
          -8.9
        ],
        "base": 31.6
      },
      "cog": {
        "path": "M14.8 2.67A1.8 1.8 0 0 1 17.2 2.67L19.62 4.83A1.4 1.4 0 0 0 20.69 5.18L23.92 4.86A1.8 1.8 0 0 1 25.86 6.27L26.55 9.44A1.4 1.4 0 0 0 27.21 10.35L30.02 11.98A1.8 1.8 0 0 1 30.76 14.27L29.45 17.24A1.4 1.4 0 0 0 29.45 18.36L30.76 21.33A1.8 1.8 0 0 1 30.02 23.62L27.21 25.25A1.4 1.4 0 0 0 26.55 26.16L25.86 29.33A1.8 1.8 0 0 1 23.92 30.74L20.69 30.42A1.4 1.4 0 0 0 19.62 30.77L17.2 32.93A1.8 1.8 0 0 1 14.8 32.93L12.38 30.77A1.4 1.4 0 0 0 11.31 30.42L8.08 30.74A1.8 1.8 0 0 1 6.14 29.33L5.45 26.16A1.4 1.4 0 0 0 4.79 25.25L1.98 23.62A1.8 1.8 0 0 1 1.24 21.33L2.55 18.36A1.4 1.4 0 0 0 2.55 17.24L1.24 14.27A1.8 1.8 0 0 1 1.98 11.98L4.79 10.35A1.4 1.4 0 0 0 5.45 9.44L6.14 6.27A1.8 1.8 0 0 1 8.08 4.86L11.31 5.18A1.4 1.4 0 0 0 12.38 4.83z",
        "face": [
          13,
          11
        ],
        "lift": -1.8,
        "wear": [
          0,
          -9.1
        ],
        "base": 32
      },
      "crest": {
        "path": "M4.6 5.5H27.4A4.6 4.6 0 0 1 32 10.1V15.6C32 23 25.6 28.8 18.2 31.6Q16 32.4 13.8 31.6C6.4 28.8 0 23 0 15.6V10.1A4.6 4.6 0 0 1 4.6 5.5z",
        "face": [
          15,
          11
        ],
        "lift": 0.8,
        "wear": [
          0,
          -8.5
        ],
        "base": 32
      },
      "dome": {
        "path": "M0 20.5A16 15.6 0 0 1 32 20.5V25.5A4 4 0 0 1 28 29.5H4A4 4 0 0 1 0 25.5z",
        "face": [
          15,
          11
        ],
        "lift": -3,
        "wear": [
          0,
          -7.9
        ],
        "base": 29.5
      },
      "flower": {
        "path": "M9.73 7.9A6.6 6.14 0 0 1 22.27 7.9A6.6 6.14 0 0 1 28.54 18A6.6 6.14 0 0 1 22.27 28.1A6.6 6.14 0 0 1 9.73 28.1A6.6 6.14 0 0 1 3.46 18A6.6 6.14 0 0 1 9.73 7.9z",
        "face": [
          13,
          11
        ],
        "lift": -2,
        "wear": [
          0,
          -9.9
        ],
        "base": 32
      },
      "gem": {
        "path": "M4.98 6.3A3.4 3.4 0 0 1 7.65 5L24.35 5A3.4 3.4 0 0 1 27.02 6.3L31.57 12.07A3.6 3.6 0 0 1 31.46 16.65L19.79 30.2A5 5 0 0 1 12.21 30.2L0.54 16.65A3.6 3.6 0 0 1 0.43 12.07z",
        "face": [
          14,
          11
        ],
        "lift": 1.6,
        "wear": [
          0,
          -8.5
        ],
        "base": 32
      },
      "ghost": {
        "path": "M16 4.4C24.4 4.4 30.6 10 30.6 18V28.4C30.6 31.4 27.2 32 25.8 29.8C24.6 28 22.4 28 21.2 29.8L20.6 30.6C18.6 33 13.4 33 11.4 30.6L10.8 29.8C9.6 28 7.4 28 6.2 29.8C4.8 32 1.4 31.4 1.4 28.4V18C1.4 10 7.6 4.4 16 4.4z",
        "face": [
          14,
          12
        ],
        "lift": 0,
        "wear": [
          0,
          -8.1
        ],
        "base": 31
      },
      "leaf": {
        "path": "M0 17.5A12 12 0 0 1 12 5.5L29.4 5.5A2.6 2.6 0 0 1 32 8.1L32 18A12 12 0 0 1 20 30L2.6 30A2.6 2.6 0 0 1 0 27.4z",
        "face": [
          15,
          11
        ],
        "lift": -1.4,
        "wear": [
          1,
          -8.5
        ],
        "base": 30
      },
      "nut": {
        "path": "M6.42 6.86A4 4 0 0 1 9.8 5L22.2 5A4 4 0 0 1 25.58 6.86L31.04 15.46A4 4 0 0 1 31.04 19.74L25.58 28.34A4 4 0 0 1 22.2 30.2L9.8 30.2A4 4 0 0 1 6.42 28.34L0.96 19.74A4 4 0 0 1 0.96 15.46z",
        "face": [
          15,
          11
        ],
        "lift": -1.4,
        "wear": [
          0,
          -8.5
        ],
        "base": 30.2
      },
      "orb": {
        "path": "M16 4.4a13.2 13.2 0 0 1 0 26.4a13.2 13.2 0 0 1 0-26.4z",
        "face": [
          13,
          12
        ],
        "lift": -1.4,
        "wear": [
          0,
          -7.9
        ],
        "base": 30.8
      },
      "peak": {
        "path": "M10.29 5.25A6.6 6.6 0 0 1 21.71 5.25L31.18 21.59A6 6 0 0 1 25.99 30.6L6.01 30.6A6 6 0 0 1 0.82 21.59z",
        "face": [
          12,
          11
        ],
        "lift": -5,
        "wear": [
          0,
          -9.5
        ],
        "base": 30.6
      },
      "plus": {
        "path": "M7 9.4A4.4 4.4 0 0 1 11.4 5L20.6 5A4.4 4.4 0 0 1 25 9.4L25 8.8A1.6 1.6 0 0 0 26.6 10.4L28 10.4A4.4 4.4 0 0 1 32.4 14.8L32.4 21A4.4 4.4 0 0 1 28 25.4L26.6 25.4A1.6 1.6 0 0 0 25 27L25 26.4A4.4 4.4 0 0 1 20.6 30.8L11.4 30.8A4.4 4.4 0 0 1 7 26.4L7 27A1.6 1.6 0 0 0 5.4 25.4L4 25.4A4.4 4.4 0 0 1 -0.4 21L-0.4 14.8A4.4 4.4 0 0 1 4 10.4L5.4 10.4A1.6 1.6 0 0 0 7 8.8z",
        "face": [
          15,
          11
        ],
        "lift": -1.8,
        "wear": [
          0,
          -8.5
        ],
        "base": 30.8
      },
      "puck": {
        "path": "M10.4 6.5h11.2a10.8 10.8 0 0 1 0 21.6H10.4a10.8 10.8 0 0 1 0-21.6z",
        "face": [
          15,
          9.5
        ],
        "lift": -1,
        "wear": [
          0,
          -7.5
        ],
        "base": 28.1
      },
      "slant": {
        "path": "M5.78 8.74A5 5 0 0 1 10.47 5.5L26.78 5.5A5 5 0 0 1 31.47 12.26L26.22 26.26A5 5 0 0 1 21.53 29.5L5.22 29.5A5 5 0 0 1 0.53 22.74z",
        "face": [
          14,
          10
        ],
        "lift": -1.4,
        "wear": [
          2.4,
          -8.5
        ],
        "base": 29.5
      },
      "spool": {
        "path": "M4 5.5H28C32 5.5 33.4 9.4 30.6 12C27.8 14.6 27.8 21 30.6 23.6C33.4 26.2 32 30 28 30H4C0 30-1.4 26.2 1.4 23.6C4.2 21 4.2 14.6 1.4 12C-1.4 9.4 0 5.5 4 5.5z",
        "face": [
          14,
          11
        ],
        "lift": -1.6,
        "wear": [
          0,
          -8.5
        ],
        "base": 30
      },
      "star": {
        "path": "M12.9 3.42A4 4 0 0 1 19.1 3.42L22.79 7.95A3 3 0 0 0 24.03 8.86L29.48 10.96A4 4 0 0 1 31.4 16.86L28.23 21.76A3 3 0 0 0 27.75 23.23L27.43 29.06A4 4 0 0 1 22.41 32.71L16.77 31.21A3 3 0 0 0 15.23 31.21L9.59 32.71A4 4 0 0 1 4.57 29.06L4.25 23.23A3 3 0 0 0 3.77 21.76L0.6 16.86A4 4 0 0 1 2.52 10.96L7.97 8.86A3 3 0 0 0 9.21 7.95z",
        "face": [
          13,
          11
        ],
        "lift": -2,
        "wear": [
          0,
          -9.5
        ],
        "base": 33
      },
      "stool": {
        "path": "M0 13.5A8 8 0 0 1 8 5.5L24 5.5A8 8 0 0 1 32 13.5L32 27A4 4 0 0 1 28 31L24 31A2.4 2.4 0 0 1 21.6 28.6L21.6 27.6A1.6 1.6 0 0 0 20 26L12 26A1.6 1.6 0 0 0 10.4 27.6L10.4 28.6A2.4 2.4 0 0 1 8 31L4 31A4 4 0 0 1 0 27z",
        "face": [
          15,
          10
        ],
        "lift": 0.4,
        "wear": [
          0,
          -8.5
        ],
        "base": 31
      },
      "wedge": {
        "path": "M0.6 26A21 21 0 0 1 21.6 5L27 5A4.4 4.4 0 0 1 31.4 9.4L31.4 26A4.4 4.4 0 0 1 27 30.4L5 30.4A4.4 4.4 0 0 1 0.6 26z",
        "face": [
          14,
          11
        ],
        "lift": -2,
        "wear": [
          2.6,
          -8.5
        ],
        "base": 30.4
      }
    },
    "eyes": {
      "round": {
        "offset": 6,
        "white": {
          "circle": 5
        },
        "pupil": 2.1
      },
      "tall": {
        "offset": 5.5,
        "white": {
          "rect": [
            7,
            11,
            3.5
          ]
        },
        "pupil": 2.1
      },
      "square": {
        "offset": 6,
        "white": {
          "rect": [
            9,
            9,
            2.2
          ]
        },
        "pupil": 2.1
      },
      "half": {
        "offset": 6.2,
        "white": {
          "path": "M-5.5-2.5h11a5.5 5.5 0 0 1-11 0z"
        },
        "pupil": 1.9,
        "pupilY": 0.2
      },
      "band": {
        "offset": 5,
        "white": {
          "rect": [
            23,
            9,
            4.5
          ]
        },
        "joined": true,
        "pupil": 2.1
      },
      "bead": {
        "offset": 5.6,
        "white": {
          "circle": 3
        },
        "pupil": 1
      },
      "one": {
        "offset": 0,
        "white": {
          "circle": 6.7
        },
        "pupil": 2.9,
        "joined": true,
        "single": true
      },
      "odd": {
        "offset": 5.9,
        "white": {
          "circle": 5.5
        },
        "pupil": 2.2,
        "other": {
          "white": {
            "circle": 3.9
          },
          "pupil": 1.6
        }
      },
      "keen": {
        "offset": 6,
        "white": {
          "path": "M-4.2-2.71L4.96-0.6A5 5 0 1 1-4.2-2.71z"
        },
        "pupil": 2,
        "pupilY": 0.8,
        "mirror": true
      },
      "kind": {
        "offset": 6,
        "white": {
          "path": "M-4.97-0.51L4.15-2.79A5 5 0 1 1-4.97-0.51z"
        },
        "pupil": 2,
        "pupilY": 0.8,
        "mirror": true
      },
      "specs": {
        "offset": 6,
        "white": {
          "path": "M-8-4.4h4a2.6 2.6 0 0 1 2.6 2.6v.4h2.8v-.4a2.6 2.6 0 0 1 2.6-2.6h4a2.6 2.6 0 0 1 2.6 2.6v3.6a2.6 2.6 0 0 1-2.6 2.6h-4a2.6 2.6 0 0 1-2.6-2.6v-.8h-2.8v.8a2.6 2.6 0 0 1-2.6 2.6h-4a2.6 2.6 0 0 1-2.6-2.6v-3.6a2.6 2.6 0 0 1 2.6-2.6z"
        },
        "pupil": 2,
        "joined": true
      }
    },
    "glyphs": {
      "arc": "M-3.6 1.8q3.6-5.4 7.2 0",
      "cross": "M-2.8-2.8l5.6 5.6m0-5.6l-5.6 5.6",
      "shut": "M-3.4-0.6q3.4 3 6.8 0"
    },
    "objects": {
      "acorn": "<path d='M16 -3C25.6 -3 33.4 1.2 33.4 6.6C33.4 9.4 31.8 11 29.6 11.4C29.4 20.6 25.4 27.4 19.8 30.2Q17.6 31.2 16.8 32.8Q16 34 15.2 32.8Q14.4 31.2 12.2 30.2C6.6 27.4 2.6 20.6 2.4 11.4C.2 11 -1.4 9.4 -1.4 6.6C-1.4 1.2 6.4 -3 16 -3z' fill='body' eyes='18.4' lenses='1'/><path d='M16 -2.4V-3.4Q16 -5.2 18.4 -5.4' fill='none' stroke='object' stroke-width='3.2' stroke-linecap='round'/><path d='M16 -3.4C26 -3.4 33.8 1 33.8 6.6C33.8 10 31.4 11.6 28 11.6H4C.6 11.6 -1.8 10 -1.8 6.6C-1.8 1 6 -3.4 16 -3.4Z' fill='object'/>",
      "artichoke": "<path d='M16 -5C19 -3 21.4 0 22.2 3.2C24 1.6 26.4 .8 28.8 .8C30 4 30.2 7.4 29.4 10.4C31.2 10 33.2 10.2 35 11C35.4 22.6 28.6 32.4 16 32.4C3.4 32.4 -3.4 22.6 -3 11C-1.2 10.2 .8 10 2.6 10.4C1.8 7.4 2 4 3.2 .8C5.6 .8 8 1.6 9.8 3.2C10.6 0 13 -3 16 -5z' fill='body' eyes='18.6'/><path d='M16 -6.6C20.6 -3.4 23 .8 23 4.8C23 9 20 11.4 16 11.4C12 11.4 9 9 9 4.8C9 .8 11.4 -3.4 16 -6.6Z' fill='object'/>",
      "blueberry": "<path d='M16 .8a16 16 0 0 1 0 32a16 16 0 0 1 0-32z' fill='body' eyes='14.6'/><path d='M6.8 -3.6Q7.6 -5 9.2 -4L12.4 -2L14.6 -5Q16 -6.6 17.4 -5L19.6 -2L22.8 -4Q24.4 -5 25.2 -3.6C25.6 0 24 3.4 22.4 4.4Q16 7.4 9.6 4.4C8 3.4 6.4 0 6.8 -3.6Z' fill='object'/>",
      "bulb": "<path d='M16 -.6C20.8 -.6 24.2 2.6 24.2 6.8C24.2 9.4 22.8 11.4 20.8 12.6V14.6H11.2V12.6C9.2 11.4 7.8 9.4 7.8 6.8C7.8 2.6 11.2 -.6 16 -.6Z' fill='object'/><path d='M12.8 6.4L16 9.2L19.2 6.4M16 9.2V13' fill='none' stroke='detail' stroke-width='1.8' stroke-linecap='round'/><path d='M10 13.4H22V16.6C19 17.4 13 17.4 10 16.6Z' fill='detail'/>",
      "cactus": "<path d='M16 -2C24.6 -2 28.6 4 28.6 12V24.4C28.6 29.6 25.6 32 20.6 32H11.4C6.4 32 3.4 29.6 3.4 24.4V12C3.4 4 7.4 -2 16 -2z' fill='body' eyes='13.6' lenses='2'/><path d='M4.6 24.6H2.6A4 4 0 0 1 -1.4 20.6V18M27.4 21.4H29.4A4 4 0 0 0 33.4 17.4V13.4' fill='none' stroke='object' stroke-width='6' stroke-linecap='round'/><circle cx='12.2' cy='-3.6' r='2.7' fill='object'/><circle cx='19.8' cy='-3.6' r='2.7' fill='object'/><circle cx='16' cy='-4.6' r='2.9' fill='object'/><circle cx='16' cy='-2.6' r='2.4' fill='object'/>",
      "carrot": "<path d='M16 3C25.4 1.4 33.6 4.6 33.2 12C32.6 20.8 24.4 29.8 18 33.4Q16 34.4 14 33.4C7.6 29.8 -.6 20.8 -1.2 12C-1.6 4.6 6.6 1.4 16 3z' fill='body' eyes='13.8'/><path d='M16 4V-4M12.6 4.4C12 1 9.6 -1 6.4 -1.6M19.4 4.4C20 1 22.4 -1 25.6 -1.6' fill='none' stroke='object' stroke-width='5' stroke-linecap='round'/><path d='M1.6 18H4.4M23.4 26.4H26' fill='none' stroke='detail' stroke-width='2.2' stroke-linecap='round'/>",
      "chestnut": "<path d='M16 -5C17.2 -1.8 20 .4 23.6 1.8C30.4 4.6 34.8 10 34.8 17.4C34.8 26.6 28.6 32.2 16 32.2C3.4 32.2 -2.8 26.6 -2.8 17.4C-2.8 10 1.6 4.6 8.4 1.8C12 .4 14.8 -1.8 16 -5z' fill='body' eyes='14.6'/><path d='M-1.6 23.6C4 21.8 10 23.4 16 23.4C22 23.4 28 21.8 33.6 23.6C31.4 29.4 25.6 32.2 16 32.2C6.4 32.2 .6 29.4 -1.6 23.6Z' fill='object'/>",
      "clover": "<path d='M16 3.4C17.6 -2.4 22.4 -5.4 26.6 -3.2C30.4 -1.2 30.4 2.6 28.8 5.6C32.8 5.8 35.8 9 35.6 13.4C35.4 19 30.4 22.4 24.8 21.4C27 25 25.6 29.8 21.6 31.4C19.2 32.4 17 31.6 16 29.6C15 31.6 12.8 32.4 10.4 31.4C6.4 29.8 5 25 7.2 21.4C1.6 22.4 -3.4 19 -3.6 13.4C-3.8 9 -.8 5.8 3.2 5.6C1.6 2.6 1.6 -1.2 5.4 -3.2C9.6 -5.4 14.4 -2.4 16 3.4z' fill='body' eyes='13'/><path d='M16 21.4V26.4M9.4 5.6L7 2.4M22.6 5.6L25 2.4' fill='none' stroke='object' stroke-width='2' stroke-linecap='round'/>",
      "corn": "<path d='M16 -6.6C24.4 -6.6 29.4 2 29.4 13C29.4 25 24.8 32.4 16 32.4C7.2 32.4 2.6 25 2.6 13C2.6 2 7.6 -6.6 16 -6.6z' fill='body' eyes='13.6'/><circle cx='16' cy='-3' r='1.7' fill='detail'/><circle cx='11' cy='0' r='1.7' fill='detail'/><circle cx='21' cy='0' r='1.7' fill='detail'/><circle cx='16' cy='2.6' r='1.7' fill='detail'/><circle cx='7.4' cy='4' r='1.7' fill='detail'/><circle cx='24.6' cy='4' r='1.7' fill='detail'/><path d='M-3.4 13.6Q-3.4 12 -1.8 12.6C6 15.6 12.6 22.6 16 32.8C5.6 33.4 -3 26.6 -3.4 13.6Z' fill='object'/><path d='M35.4 13.6Q35.4 12 33.8 12.6C26 15.6 19.4 22.6 16 32.8C26.4 33.4 35 26.6 35.4 13.6Z' fill='object'/>",
      "fir": "<path d='M13.4 -4.6Q16 -8 18.6 -4.6L25 3.8Q27.2 7.4 23.8 8L30 14.8Q32 18 28.8 18.6L34.4 25Q36.6 29.6 32 29.8H0Q-4.6 29.6 -2.4 25L3.2 18.6Q0 18 2 14.8L8.2 8Q4.8 7.4 7 3.8z' fill='body' eyes='21.4'/><path d='M13.4 -4.6Q16 -8 18.6 -4.6L25 3.8Q26.6 6.6 24.4 7.6C22.4 8.6 20.6 7 19 5.6C18 7.6 17.2 9.4 16 9.4C14.8 9.4 14 7.6 13 5.6C11.4 7 9.6 8.6 7.6 7.6Q5.4 6.6 7 3.8Z' fill='object'/><rect x='11.6' y='28.4' width='8.8' height='5.6' rx='2' fill='object'/>",
      "flag": "<path d='M16 16V3' fill='none' stroke='object' stroke-width='2.2' stroke-linecap='round'/><path d='M16 2.6L25.6 5.6Q26.4 5.9 25.6 6.3L16 10.4Z' fill='object'/>",
      "grapes": "<path d='M-1.58 10.58A5.8 5.8 0 1 1 5.52 1.51A5.8 5.8 0 0 1 16 0.46A5.8 5.8 0 0 1 26.48 1.51A5.8 5.8 0 1 1 33.58 10.58A5.8 5.8 0 0 1 29.42 20.4A5.4 5.4 0 0 1 21.25 26.32A5.4 5.4 0 1 1 10.75 26.32A5.4 5.4 0 0 1 2.58 20.4A5.8 5.8 0 0 1 -1.58 10.58z' fill='body' eyes='13.4'/><path d='M16 -1C18.6 -1 20.6 -2 22 -3.4Q24.6 -1.8 25 1Q22.8 3 20 2.6Q18.8 5 16 5.6Q13.2 5 12 2.6Q9.2 3 7 1Q7.4 -1.8 10 -3.4C11.4 -2 13.4 -1 16 -1Z' fill='object'/><path d='M16 1V-3.6Q16 -5.2 17.8 -5.4' fill='none' stroke='object' stroke-width='3.2' stroke-linecap='round'/>",
      "houseplant": "<path d='M1.6 8.8H30.4A2.6 2.6 0 0 1 30.4 14H30L28.2 27A5.8 5.8 0 0 1 22.4 32.4H9.6A5.8 5.8 0 0 1 3.8 27L2 14H1.6A2.6 2.6 0 0 1 1.6 8.8z' fill='body' eyes='21'/><path d='M16 9.4C10.4 5.4 10.8 -3 16 -7C21.2 -3 21.6 5.4 16 9.4Z' fill='object'/><path d='M13.6 9.8C5.6 10.2 .2 4.8 .2 -2.6C8 -3 13.6 1.8 13.6 9.8Z' fill='object'/><path d='M18.4 9.8C26.4 10.2 31.8 4.8 31.8 -2.6C24 -3 18.4 1.8 18.4 9.8Z' fill='object'/><rect x='-1.4' y='8.4' width='34.8' height='6' rx='3' fill='detail'/>",
      "mushroom": "<path d='M16 -6.4C27.4 -6.4 35 .2 35 8C35 11.8 32.4 13.6 28.6 13.6H28.2C28.6 17.6 29.6 20.4 29.6 24C29.6 29.4 25.6 32 20.6 32H11.4C6.4 32 2.4 29.4 2.4 24C2.4 20.4 3.4 17.6 3.8 13.6H3.4C-.4 13.6 -3 11.8 -3 8C-3 .2 4.6 -6.4 16 -6.4z' fill='body' eyes='20.6'/><path d='M16 -6.8C27.6 -6.8 35.4 0 35.4 8C35.4 12.2 32.4 14 28.6 14H3.4C-.4 14 -3.4 12.2 -3.4 8C-3.4 0 4.4 -6.8 16 -6.8Z' fill='object'/><circle cx='17' cy='1' r='4' fill='detail'/><circle cx='4.6' cy='6' r='3' fill='detail'/><circle cx='28.2' cy='6.8' r='2.8' fill='detail'/>",
      "onion": "<path d='M12 -4C12.6 .4 10.6 3 7.4 4.8C1.2 8.2 -2.8 12.6 -2.8 18.4C-2.8 26.6 5.2 31.4 16 31.4C26.8 31.4 34.8 26.6 34.8 18.4C34.8 12.6 30.8 8.2 24.6 4.8C21.4 3 19.4 .4 20 -4z' fill='body' eyes='18'/><path d='M11.4 -4.4Q11 -6.8 13 -6Q14.6 -7.6 16 -6.2Q17.4 -7.6 19 -6Q21 -6.8 20.6 -4.4C20 .4 22 3.4 25.4 5.2C22.4 8.4 19.4 9.6 16 9.6C12.6 9.6 9.6 8.4 6.6 5.2C10 3.4 12 .4 11.4 -4.4Z' fill='object'/><path d='M11.6 30.4V31M16 30.4V31.8M20.4 30.4V31' fill='none' stroke='object' stroke-width='2.8' stroke-linecap='round'/>",
      "pear": "<path d='M16 -2C22 -2 23.4 3 24.4 7C25.6 11.6 32 14.4 32 22C32 29 25.4 32.4 16 32.4C6.6 32.4 0 29 0 22C0 14.4 6.4 11.6 7.6 7C8.6 3 10 -2 16 -2z' fill='body' eyes='18.6'/><path d='M18.6 -4.4Q19 -5.6 20.6 -5.8' fill='none' stroke='object' stroke-width='2.4' stroke-linecap='round'/><path d='M4.4 4.6C1.4 -1.6 8.4 -6.4 17 -6C25.6 -5.6 31.4 -1.6 28.6 3C26.6 6.2 21 5 15.6 5.6C10 6.2 6.2 8 4.4 4.6Z' fill='object'/>",
      "pineapple": "<path d='M16 5.4C24.6 5.4 30.4 10.6 30.4 18.8C30.4 27 24.6 32.6 16 32.6C7.4 32.6 1.6 27 1.6 18.8C1.6 10.6 7.4 5.4 16 5.4z' fill='body' eyes='16.6'/><path d='M16 7V-4.4M12 7.4C11.6 2.6 9.8 -.6 6.6 -3M20 7.4C20.4 2.6 22.2 -.6 25.4 -3M9.6 8C8 5.4 5.6 4 2.6 3.6M22.4 8C24 5.4 26.4 4 29.4 3.6' fill='none' stroke='object' stroke-width='4.4' stroke-linecap='round'/><path d='M3.4 22.6L12.4 31.2M28.6 22.6L19.6 31.2M11.4 23.6L19.8 31.4M20.6 23.6L12.2 31.4M8.4 23.8L5.2 27M23.6 23.8L26.8 27' fill='none' stroke='detail' stroke-width='1.7' stroke-linecap='round'/>",
      "pumpkin": "<path d='M16 4.6C22 1.6 35 3.4 35 17.6C35 28.6 27.4 32.4 16 32.4C4.6 32.4 -3 28.6 -3 17.6C-3 3.4 10 1.6 16 4.6z' fill='body' eyes='14.4'/><path d='M12.6 6C13 2.6 12.4 .4 10.8 -1.4C9.4 -3 10.4 -5 12.4 -5.2L16.4 -5.6C18.2 -5.8 19 -4.8 19 -3.2C19 .4 19 3 19.6 6Q16 8 12.6 6Z' fill='object'/><path fill='dark' d='M14.77 25.48L10.72 23.63Q8.96 23.1 8.96 24.86V28.74Q8.96 30.5 10.72 29.97L14.77 28.12Q16 28.91 17.23 28.12L21.28 29.97Q23.04 30.5 23.04 28.74V24.86Q23.04 23.1 21.28 23.63L17.23 25.48Q16 24.69 14.77 25.48Z'/>",
      "radish": "<path d='M16 3.4C26 3.4 32.6 8.6 32.6 16.6C32.6 24.6 26 29.4 19.4 30.4Q17.4 30.8 16.8 32.8Q16 34.4 15.2 32.8Q14.6 30.8 12.6 30.4C6 29.4 -.6 24.6 -.6 16.6C-.6 8.6 6 3.4 16 3.4z' fill='body' eyes='15.4'/><path d='M13 5.4C10 5 5 4 4 -1Q3.8 -3.2 6 -3.2C9 -3.2 11 -2.2 12.4 -.8C12.4 -3.6 13.6 -6 16 -6.8C18.4 -6 19.6 -3.6 19.6 -.8C21 -2.2 23 -3.2 26 -3.2Q28.2 -3.2 28 -1C27 4 22 5 19 5.4Q16 6.4 13 5.4Z' fill='object'/><path d='M31.6 17.6C31.6 23.4 27 26.4 20.4 26.4' fill='none' stroke='dark' stroke-width='1.9' stroke-linecap='round'/><rect x='15' y='24.2' width='6.6' height='4.4' rx='2.2' fill='dark'/><rect x='29.6' y='11.4' width='4.8' height='9' rx='2.4' fill='object'/>",
      "strawberry": "<path d='M16 3C25.4 .6 33.4 4.6 33.4 12.4C33.4 22 25.4 32.6 16 32.6C6.6 32.6 -1.4 22 -1.4 12.4C-1.4 4.6 6.6 .6 16 3z' fill='body' eyes='14.4'/><path d='M16 -2V-5.4' fill='none' stroke='object' stroke-width='3.4' stroke-linecap='round'/><path d='M16 -3.6C21 -4 26.6 -3 28.8 1C29.4 2.6 28.4 3.6 26.8 3.4C25 3.2 23.4 3.6 22.2 4.4C22 6.4 20.4 8 19 7.8C17.6 7.6 17 5.6 16 5.6C15 5.6 14.4 7.6 13 7.8C11.6 8 10 6.4 9.8 4.4C8.6 3.6 7 3.2 5.2 3.4C3.6 3.6 2.6 2.6 3.2 1C5.4 -3 11 -4 16 -3.6Z' fill='object'/><path d='M9.8 24V25.2M16 27V28.2M22.2 24V25.2' fill='none' stroke='detail' stroke-width='2.6' stroke-linecap='round'/>",
      "sunflower": "<path d='M16 .6a13.4 13.4 0 0 1 0 26.8a13.4 13.4 0 0 1 0-26.8z' fill='body' eyes='14'/><path fill-rule='evenodd' d='M16 0.4C16.79 -5.78 20.34 -5.93 22.3 -5.4C24.21 -4.68 26.99 -2.47 23.99 3C28.27 -1.54 31.22 0.42 32.5 2.01C33.62 3.72 34.57 7.13 28.93 9.8C35.06 8.64 36.3 11.96 36.4 14C36.3 16.04 35.06 19.36 28.93 18.2C34.57 20.87 33.62 24.28 32.5 25.99C31.22 27.58 28.27 29.54 23.99 25C26.99 30.47 24.21 32.68 22.3 33.4C20.34 33.93 16.79 33.78 16 27.6C15.21 33.78 11.66 33.93 9.7 33.4C7.79 32.68 5.01 30.47 8.01 25C3.73 29.54 0.78 27.58 -0.5 25.99C-1.62 24.28 -2.57 20.87 3.07 18.2C-3.06 19.36 -4.3 16.04 -4.4 14C-4.3 11.96 -3.06 8.64 3.07 9.8C-2.57 7.13 -1.62 3.72 -0.5 2.01C0.78 0.42 3.73 -1.54 8.01 3C5.01 -2.47 7.79 -4.68 9.7 -5.4C11.66 -5.93 15.21 -5.78 16 0.4zM16 1a13 13 0 0 0 0 26a13 13 0 0 0 0-26z'/>",
      "tree": "<path d='M16 -6C21 -6 24.6 -3.4 25.8 .6C30.8 1 34.6 5 34.6 10C34.6 12.4 33.8 14.4 32.4 16C32.6 21.4 28.4 25.4 23.4 25.2C21.4 26.8 18.8 27.6 16 27.6C13.2 27.6 10.6 26.8 8.6 25.2C3.6 25.4 -.6 21.4 -.4 16C-1.8 14.4 -2.6 12.4 -2.6 10C-2.6 5 1.2 1 6.2 .6C7.4 -3.4 11 -6 16 -6z' fill='body' eyes='11.4'/><path d='M11.6 25.6H20.4C20.6 29 21.8 31 24.4 32Q25.4 33.4 23.8 33.4H8.2Q6.6 33.4 7.6 32C10.2 31 11.4 29 11.6 25.6Z' fill='object'/>",
      "tulip": "<path d='M4.4 -1.4C8.4 -2 11.4 .8 12.6 4H19.4C20.6 .8 23.6 -2 27.6 -1.4C30.4 -1 32.2 7.6 32.2 15.6C32.2 25.8 25.4 32 16 32C6.6 32 -.2 25.8 -.2 15.6C-.2 7.6 1.6 -1 4.4 -1.4z' fill='body' eyes='17'/><path d='M16 -6.4C19.8 -6.4 22.4 -1.4 22.4 2.6C22.4 6.8 19.6 8.8 16 8.8C12.4 8.8 9.6 6.8 9.6 2.6C9.6 -1.4 12.2 -6.4 16 -6.4Z' fill='object'/><ellipse cx='4.8' cy='23.4' rx='2.8' ry='1.9' fill='detail'/><ellipse cx='27.2' cy='23.4' rx='2.8' ry='1.9' fill='detail'/>"
    },
    "colors": {
      "amber": {
        "dark": "#f5b638",
        "light": "#a86400"
      },
      "lime": {
        "dark": "#b4e04a",
        "light": "#557d00"
      },
      "teal": {
        "dark": "#36cfc9",
        "light": "#00837d"
      },
      "sky": {
        "dark": "#5ab4f5",
        "light": "#1877c9"
      },
      "iris": {
        "dark": "#8e96ff",
        "light": "#5560e8"
      },
      "violet": {
        "dark": "#c08bff",
        "light": "#8a4fe0"
      },
      "pink": {
        "dark": "#ff86c0",
        "light": "#cf2f88"
      },
      "lemon": {
        "dark": "#ffe873",
        "light": "#8c7400"
      },
      "mint": {
        "dark": "#a5f3cf",
        "light": "#0b7a55"
      },
      "cobalt": {
        "dark": "#5f7dff",
        "light": "#2747d0"
      },
      "orchid": {
        "dark": "#f0a6ff",
        "light": "#b32fc4"
      },
      "clay": {
        "dark": "#dcb99a",
        "light": "#754a30"
      }
    },
    "roles": {
      "chief": {
        "silhouettes": [
          "tile"
        ],
        "eyes": [
          "round"
        ],
        "colors": [
          "ink"
        ]
      },
      "aide": {
        "silhouettes": [
          "sprout"
        ],
        "eyes": [
          "round"
        ],
        "colors": [
          "ink"
        ]
      },
      "project": {
        "silhouettes": [
          "seedling"
        ],
        "eyes": [
          "round"
        ]
      },
      "lead": {
        "silhouettes": [
          "bell",
          "bowl",
          "bucket",
          "bun",
          "capsule",
          "cloud",
          "club",
          "cog",
          "crest",
          "dome",
          "flower",
          "gem",
          "ghost",
          "leaf",
          "nut",
          "orb",
          "peak",
          "plus",
          "puck",
          "slant",
          "spool",
          "star",
          "stool",
          "wedge"
        ]
      },
      "member": {
        "silhouettes": [
          "hex",
          "shield",
          "drop",
          "pill",
          "clover",
          "ball",
          "egg",
          "bean",
          "triangle",
          "loaf",
          "pebble"
        ]
      }
    },
    "rig": {
      "eyeLift": 1.5,
      "wear": -8.5,
      "lens": 6,
      "face": [
        13,
        11
      ],
      "base": 31,
      "glyphOffset": 6,
      "pupilLead": 16,
      "lean": 3.2,
      "squashWidth": 0.6,
      "ring": 1.24,
      "edge": 0.93,
      "blinkLid": 0.05,
      "tapDecay": 16,
      "springs": {
        "head": 14,
        "lid": 36,
        "body": 45
      },
      "breath": {
        "depth": 0.016,
        "rate": 1.7
      },
      "hop": {
        "gather": 0.1,
        "rise": 0.26,
        "fall": 0.14,
        "crouch": 0.14,
        "stretch": 0.1,
        "reach": 0.07,
        "land": 0.16,
        "damping": 9,
        "ring": 22,
        "length": 1
      },
      "rest": {
        "after": 2,
        "over": 0.32
      },
      "follow": {
        "yaw": 38,
        "pitch": 30,
        "reach": 1.6,
        "tapHold": 2.5
      }
    },
    "states": {
      "idle": {
        "label": "Idle",
        "loop": 6.4,
        "stagger": true,
        "mirror": true,
        "breath": 1,
        "head": [
          [
            0,
            -24,
            4
          ],
          [
            1.4,
            0,
            0
          ],
          [
            2.6,
            22,
            -6
          ],
          [
            4.2,
            22,
            12
          ],
          [
            4.9,
            0,
            0
          ]
        ],
        "blinks": [
          [
            2.9,
            0.12
          ],
          [
            5.4,
            0.11
          ],
          [
            5.66,
            0.11
          ]
        ],
        "still": {
          "yaw": 0,
          "pitch": 0
        }
      },
      "working": {
        "label": "Working",
        "news": "start",
        "loop": 1.6,
        "stagger": true,
        "head": [
          [
            0,
            -24,
            -17
          ],
          [
            0.35,
            -12,
            -13
          ],
          [
            0.55,
            0,
            -13
          ],
          [
            0.75,
            12,
            -13
          ],
          [
            0.95,
            24,
            -13
          ]
        ],
        "taps": [
          [
            0,
            0.07
          ],
          [
            0.35,
            0.045
          ],
          [
            0.55,
            0.045
          ],
          [
            0.75,
            0.045
          ],
          [
            0.95,
            0.045
          ]
        ],
        "blinks": [
          [
            0,
            0.12
          ]
        ],
        "still": {
          "yaw": 18,
          "pitch": -13
        }
      },
      "thinking": {
        "label": "Thinking",
        "news": "start",
        "loop": 4.8,
        "stagger": true,
        "mirror": true,
        "breath": 1,
        "head": [
          [
            0,
            22,
            24,
            3
          ],
          [
            2.4,
            -22,
            24,
            -3
          ]
        ],
        "blinks": [
          [
            0,
            0.14
          ],
          [
            2.4,
            0.14
          ]
        ],
        "still": {
          "yaw": 20,
          "pitch": 24,
          "tilt": 3
        }
      },
      "needs": {
        "label": "Needs you",
        "news": "needs",
        "loop": 3.6,
        "ring": true,
        "head": [
          [
            0,
            0,
            2
          ]
        ],
        "hops": [
          [
            0,
            5
          ],
          [
            0.72,
            3.5
          ]
        ],
        "blinks": [
          [
            2.5,
            0.14
          ]
        ],
        "still": {
          "pitch": 2
        }
      },
      "blocked": {
        "label": "Blocked",
        "loop": 7,
        "stagger": true,
        "breath": 0.6,
        "lid": 0.3,
        "slump": 0.07,
        "head": [
          [
            0,
            -12,
            -16
          ],
          [
            3,
            0,
            -16
          ],
          [
            3.5,
            12,
            -16
          ],
          [
            6.5,
            0,
            -16
          ]
        ],
        "still": {
          "pitch": -16
        }
      },
      "done": {
        "label": "Done",
        "news": "done",
        "face": "arc",
        "breath": 1,
        "breathAfter": 2.2,
        "head": [
          [
            0,
            0,
            3
          ]
        ],
        "hops": [
          [
            0,
            6.5
          ],
          [
            1.05,
            3
          ]
        ],
        "spin": {
          "at": 0.1,
          "over": 0.42,
          "turns": 1
        },
        "still": {
          "pitch": 3
        }
      },
      "error": {
        "label": "Failed",
        "news": "fail",
        "face": "cross",
        "body": "danger",
        "head": [
          [
            0,
            0,
            -5
          ]
        ],
        "shake": {
          "depth": 26,
          "rate": 34,
          "over": 0.6
        },
        "sag": {
          "squash": 0.05,
          "tilt": 7,
          "over": 0.6
        },
        "still": {
          "pitch": -5,
          "sq": -0.05,
          "tilt": 7
        }
      }
    },
    "gestures": {
      "nod": {
        "length": 0.5,
        "taps": [
          [
            0,
            0.09
          ]
        ]
      },
      "hop": {
        "length": 1,
        "hops": [
          [
            0,
            5
          ]
        ]
      },
      "shake": {
        "length": 0.5,
        "shake": {
          "depth": 20,
          "rate": 34,
          "over": 0.5
        }
      },
      "spin": {
        "length": 1,
        "hops": [
          [
            0,
            5
          ]
        ],
        "spin": {
          "at": 0.1,
          "over": 0.42,
          "turns": 1
        }
      }
    },
    "asleep": {
      "about": "Presence, not a state: an agent that is not running. Its own colour, eyes shut, still. It holds whatever state it had, and Needs you keeps its ring.",
      "label": "Offline",
      "face": "shut",
      "slump": 0.05,
      "still": {
        "pitch": -6
      }
    }
  };
  var DEG = Math.PI / 180;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function r2(n) { return Math.round(n * 100) / 100; }
  function r3(n) { return Math.round(n * 1000) / 1000; }

  /* ---------- who: one face per name ---------- */

  function hashName(name) {
    var s = SPEC.salt + ':' + String(name || 'agent').trim().toLowerCase();
    var x = 2166136261;
    for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
    return x >>> 0;
  }
  function roleOf(role) { return SPEC.roles[role] || SPEC.roles.member; }
  /* Each trait is drawn on its own, so any silhouette can meet any eyes and any colour. */
  function lookFor(name, role) {
    var x = hashName(name), r = roleOf(role);
    var eyes = r.eyes || Object.keys(SPEC.eyes), colors = r.colors || Object.keys(SPEC.colors);
    return {
      shape: r.silhouettes[x % r.silhouettes.length],
      eyes: eyes[(x >>> 8) % eyes.length],
      color: colors[(x >>> 16) % colors.length],
      seed: (x % 997) / 997
    };
  }
  var LOGO = /^#[\da-f]{6}$/i;
  /* A logo's colour is the same in both themes, and only one too dark for the eyes or too pale for a light ground is moved into sight. */
  function hueOf(color, theme) {
    if (LOGO.test(color)) return 'light-dark(oklab(from ' + color + ' clamp(.55,l,.8) a b),oklab(from ' + color + ' max(.55,l) a b))';
    var hue = SPEC.colors[color];
    return hue && 'var(--agent-' + color + ',' + (theme === 'light' ? hue.light : hue.dark) + ')';
  }
  /* One step toward green from any colour, so every seedling's leaves follow one rule, and white, which has no hue to turn, gets green ones. */
  function leafOf(hue) {
    return 'light-dark(oklab(from ' + hue + ' calc(l - .08) calc(a - .1) calc(b + .1)),oklab(from ' + hue + ' calc(l + .07) calc(a - .1) calc(b + .1)))';
  }
  /* ---------- what a lead wears, and the head it is part of: a drawing as plain markup, read into parts and nothing else ---------- */

  var TAGS = /^(path|circle|ellipse|rect|polygon|line)$/;
  var NUMBERS = /^[-\d.,\s]+$/, NUMBER = /^-?[\d.]+$/, INK = /^(body|object|detail|dark|none)$/;
  var TRAITS = {
    d: /^[MmLlHhVvCcSsQqTtAaZz\d\s.,-]+$/, points: NUMBERS, transform: /^rotate\([-\d.,\s]+\)$/, fill: INK, stroke: INK,
    'fill-rule': /^(evenodd|nonzero)$/, 'stroke-linecap': /^(round|butt|square)$/, 'stroke-linejoin': /^(round|miter|bevel)$/
  };
  ['eyes', 'lenses', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'width', 'height', 'stroke-width'].forEach(function (key) { TRAITS[key] = NUMBER; });
  /* A monocle and a pair of glasses: how far each lens stands from the middle of the face. */
  var LENSES = { 1: [6], 2: [-6, 6] };
  var worn = {};
  /* The parts of a drawing by its name, or of its own markup. What is not a plain shape in the words body, object, detail, dark and none is left out. */
  function partsOf(wear) {
    if (!wear) return [];
    if (worn[wear]) return worn[wear];
    var parts = [], element = /<(\w+)\s([^<>]*?)\/?>/g, hit;
    while ((hit = element.exec(SPEC.objects[wear] || wear))) {
      if (!TAGS.test(hit[1])) continue;
      var at = { fill: 'object' }, trait = /([\w-]+)=(?:"([^"]*)"|'([^']*)')/g, one;
      while ((one = trait.exec(hit[2]))) {
        var value = one[2] === undefined ? one[3] : one[2];
        if (TRAITS[one[1]] && TRAITS[one[1]].test(value)) at[one[1]] = value;
      }
      parts.push({ tag: hit[1], at: at });
    }
    return (worn[wear] = parts);
  }
  /* The head an agent has: the body of what it wears where that is drawn with one, or else the silhouette of its shape. */
  function headOf(shape, wear) {
    var parts = partsOf(wear);
    for (var i = 0; i < parts.length; i++) {
      var at = parts[i].at;
      if (at.fill === 'body' && at.d) return { path: at.d, face: SPEC.rig.face, middle: Number(at.eyes) || 16, lenses: LENSES[at.lenses] || [], lift: 0, base: SPEC.rig.base, wear: [0, 0] };
    }
    return SPEC.silhouettes[shape];
  }

  /* ---------- geometry: a face on an implied sphere, a body that leans and squashes ---------- */

  /* Where a face feature lands, and how much it foreshortens, when the head is turned (degrees). */
  function project(yaw, pitch, ox, oy, sil) {
    var rx = sil.face[0], ry = sil.face[1];
    var a0 = Math.asin(ox / rx), b0 = Math.asin(oy / ry);
    var a = yaw * DEG + a0, b = pitch * DEG + b0;
    return {
      x: 16 + rx * Math.sin(a) * Math.cos(b),
      y: (sil.middle || 16) - ry * Math.sin(b),
      sx: Math.max(0.04, Math.cos(a) / Math.cos(a0)),
      sy: Math.max(0.04, Math.cos(b) / Math.cos(b0)),
      tilt: -(Math.atan2(Math.sin(a), Math.cos(a)) / DEG) * Math.sin(b),
      front: Math.cos(a) * Math.cos(b) > 0.06
    };
  }
  /* kind: w = eye white, p = pupil, l = lens, g = glyph (closed-eye arc or cross). */
  function place(kind, ox, oy, pose, sil) {
    var yaw = pose.yaw, pitch = pose.pitch, lead = SPEC.rig.pupilLead;
    if (kind === 'p') { yaw += lead * Math.sin(yaw * DEG); pitch += lead * Math.sin(pitch * DEG); } /* pupils lead the turn */
    var pr = project(yaw, pitch, ox, oy, sil);
    var sy = pr.sy * (kind === 'w' ? Math.max(0.1, pose.lid) : 1);
    return {
      t: 'translate(' + r2(pr.x) + ' ' + r2(pr.y) + ') rotate(' + r2(pr.tilt) + ') scale(' + r3(pr.sx) + ' ' + r3(sy) + ')',
      show: pr.front && !(kind === 'p' && pose.lid < 0.55)
    };
  }
  /* The body: dy lifts it, sq stretches (+) or squashes (-) it from its base, tilt leans it. */
  function rigTransform(pose, sil, noLean) {
    var base = sil.base;
    var lean = pose.tilt + (noLean ? 0 : SPEC.rig.lean * Math.sin(pose.yaw * DEG));
    return 'translate(0 ' + r2(pose.dy) + ') rotate(' + r2(lean) + ' 16 ' + base + ') translate(16 ' + base + ') scale(' +
      r3(1 - pose.sq * SPEC.rig.squashWidth) + ' ' + r3(1 + pose.sq) + ') translate(-16 ' + (-base) + ')';
  }

  /* ---------- motion: read one state or gesture definition at time t ---------- */

  /* One hop, t seconds in: gather (squash), rise while slowing, fall while speeding up, land, settle. Returns [dy, sq]. */
  function hop(t, height) {
    var H = SPEC.rig.hop;
    if (t < 0 || t >= H.length) return [0, 0];
    if (t < H.gather) return [0, -H.crouch * (t / H.gather)];
    var top = H.gather + H.rise, ground = top + H.fall;
    if (t < top) { var b = (t - H.gather) / H.rise; return [-height * Math.sin(b * Math.PI / 2), H.stretch * (1 - b)]; }
    if (t < ground) { var c = (t - top) / H.fall; return [-height * (1 - c * c * c), H.reach * c]; }
    var u = t - ground;
    return [0, -H.land * Math.exp(-H.damping * u) * Math.cos(H.ring * u)];
  }
  /* Where the agent wants to be, t seconds into `def`. Head keys are held until the next one: pose to pose, never a drift. */
  function sample(def, t, seed) {
    var rig = SPEC.rig, i;
    var side = seed < 0.5 ? 1 : -1;
    var flip = def.mirror ? side : 1;
    var u = def.loop ? (t + (def.stagger ? seed * def.loop : 0)) % def.loop : t;
    var pose = { yaw: 0, pitch: 0, lid: def.lid === undefined ? 1 : def.lid, dy: 0, sq: -(def.slump || 0), tilt: 0, direct: false, spinning: false, tapped: false };
    var keys = def.head || [], key = keys[0];
    for (i = 0; i < keys.length; i++) if (keys[i][0] <= u) key = keys[i];
    if (key) { pose.yaw = key[1] * flip; pose.pitch = key[2]; pose.tilt = (key[3] || 0) * flip; }
    var blinks = def.blinks || [];
    for (i = 0; i < blinks.length; i++) if (u >= blinks[i][0] && u < blinks[i][0] + blinks[i][1]) pose.lid = Math.min(pose.lid, rig.blinkLid);
    var taps = def.taps || [], tap = null;
    for (i = 0; i < taps.length; i++) if (taps[i][0] <= u) tap = taps[i];
    if (tap) { pose.sq -= tap[1] * Math.exp(-(u - tap[0]) * rig.tapDecay); pose.tapped = true; }
    var hops = def.hops || [];
    for (i = 0; i < hops.length; i++) { var h = hop(u - hops[i][0], hops[i][1]); pose.dy += h[0]; pose.sq += h[1]; }
    if (def.breath && !(def.breathAfter && t <= def.breathAfter)) pose.sq += def.breath * rig.breath.depth * Math.sin(t * rig.breath.rate + seed * 6.3);
    if (def.spin) {
      var s = Math.min(1, Math.max(0, (t - def.spin.at) / def.spin.over));
      pose.yaw += 360 * def.spin.turns * s * s * (3 - 2 * s);
      pose.direct = pose.spinning = true;
    }
    if (def.shake) {
      pose.yaw += def.shake.depth * Math.sin(t * def.shake.rate) * Math.max(0, 1 - t / def.shake.over);
      pose.direct = true;
    }
    if (def.sag) {
      var g = Math.min(1, t / def.sag.over);
      pose.sq -= def.sag.squash * g;
      pose.tilt += def.sag.tilt * side * g;
    }
    return pose;
  }
  /* The still pose of a state: what reduced motion, print and the first paint show. */
  function stillPose(def) {
    var s = def.still || {};
    return { yaw: s.yaw || 0, pitch: s.pitch || 0, lid: def.lid === undefined ? 1 : def.lid, dy: 0, sq: s.sq === undefined ? -(def.slump || 0) : s.sq, tilt: s.tilt || 0 };
  }

  /* The one pose of a face at rest: eyes ahead, head upright, body at its own height. Asleep keeps its own. */
  function restPose(def) {
    if (def === SPEC.asleep) return stillPose(def);
    return { yaw: 0, pitch: 0, lid: def.lid === undefined ? 1 : def.lid, dy: 0, sq: 0, tilt: 0 };
  }
  function level(yaw) { return ((yaw + 180) % 360 + 360) % 360 - 180; }

  var api = {
    version: '2.1.0',
    get spec() { return SPEC; },
    look: function (name, role) { var l = lookFor(name, role); return { shape: l.shape, eyes: l.eyes, color: l.color }; },
    hue: function (color) { return hueOf(color); },
    leaf: function (color) { var hue = hueOf(color); return hue && leafOf(hue); },
    parts: partsOf,
    head: headOf,
    states: function () { return Object.keys(SPEC.states); },
    use: function (spec) { SPEC = spec; worn = {}; },
    _sample: sample, _still: stillPose, _hop: hop
  };
  root.InkAvatar = api;
  if (typeof root.HTMLElement === 'undefined' || !root.customElements || !root.document) return;

  /* ---------- the loop: one for every avatar on the page ---------- */

  var doc = root.document;
  var all = [];        /* every connected element */
  var live = [];       /* the records being animated right now */
  var raf = 0, clock = 0;
  var rests = false;
  var pointer = null, pointerBound = false;
  var reduce = root.matchMedia ? root.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function seconds() { return root.performance.now() / 1000; }
  function poseOf(def) { return rests ? restPose(def) : stillPose(def); }
  /* Where an app lets faces rest, one that follows something still moves all the time. */
  function holds(rec) { return rests && !rec.el.follow; }
  function isCalm(rec) { return rec.news === null && !rec.ease && !rec.gesture; }
  function isAtRest(rec) {
    var to = restPose(rec.def);
    for (var key in to) if (Math.abs(rec.pose[key] - to[key]) > 0.001) return false;
    return true;
  }
  function easeBack(rec, t) {
    rec.news = null;
    rec.ease = { from: Object.assign({}, rec.pose, { yaw: level(rec.pose.yaw) }), at: t };
  }

  function bindPointer() {
    if (pointerBound) return;
    pointerBound = true;
    function seen(e) { pointer = { x: e.clientX, y: e.clientY, at: root.performance ? root.performance.now() : 0, touch: e.pointerType === 'touch' }; }
    function gone() { pointer = null; }
    root.addEventListener('pointermove', seen, { passive: true });
    root.addEventListener('pointerdown', seen, { passive: true });
    root.addEventListener('blur', gone);
    doc.documentElement.addEventListener('pointerleave', gone);
  }
  /* What the avatar is looking at, as a point in the viewport, or null. */
  function aimOf(rec, now) {
    var f = rec.el._follow === undefined ? rec.el.getAttribute('follow') : rec.el._follow;
    if (!f) return null;
    if (f === 'pointer') {
      if (pointer && pointer.touch && now - pointer.at > SPEC.rig.follow.tapHold * 1000) pointer = null; /* a tap is looked at, then let go */
      return pointer;
    }
    if (typeof f === 'string') {
      if (rec.query !== f || !rec.target || !rec.target.isConnected) {
        if (rec.query === f && now < rec.retry) return null;
        rec.query = f; rec.retry = now + 500;
        try { rec.target = doc.querySelector(f); } catch (e) { rec.target = null; }
      }
      f = rec.target;
      if (!f) return null;
    }
    if (typeof f.getBoundingClientRect === 'function') {
      var b = f.getBoundingClientRect();
      return b.width || b.height ? { x: b.left + b.width / 2, y: b.top + b.height / 2 } : null;
    }
    return typeof f.x === 'number' && typeof f.y === 'number' ? f : null;
  }
  function draw(rec) {
    var p = rec.pose, x = rec.extra;
    var pose = x ? { yaw: p.yaw + x.yaw, pitch: p.pitch, lid: p.lid, dy: p.dy + x.dy, sq: p.sq + x.sq, tilt: p.tilt } : p;
    for (var i = 0; i < rec.feats.length; i++) {
      var f = rec.feats[i];
      var at = place(f.kind, f.ox, f.oy, pose, rec.sil);
      f.el.setAttribute('transform', at.t);
      f.el.style.opacity = at.show ? '' : '0';
    }
    rec.rig.setAttribute('transform', rigTransform(pose, rec.sil, !!rec.def.spin || !!(x && x.spinning)));
    rec.shown = pose;
  }
  /* One frame of the state's own motion. */
  function act(rec, now, dt) {
    var t = now / 1000;
    var S = SPEC.rig.springs, F = SPEC.rig.follow;
    var k = 1 - Math.exp(-dt * S.head), kl = 1 - Math.exp(-dt * S.lid), kb = 1 - Math.exp(-dt * S.body);
    if (rec.start === null) rec.start = t;
    var local = t - rec.start;
    var goal = sample(rec.def, local, rec.seed);
    if (!goal.direct) {
      var aim = aimOf(rec, now);
      if (aim) {
        var box = rec.el.getBoundingClientRect();
        if (box.width) {
          var reach = Math.max(24, box.width) * F.reach;
          var dx = (aim.x - (box.left + box.width / 2)) / reach, dy = (aim.y - (box.top + box.height / 2)) / reach;
          goal.yaw = F.yaw * dx / Math.sqrt(1 + dx * dx);
          goal.pitch = -F.pitch * dy / Math.sqrt(1 + dy * dy);
          if (goal.tapped) goal.sq = SPEC.rig.breath.depth * Math.sin(local * SPEC.rig.breath.rate); /* taps belong to the scripted steps */
        }
      }
    }
    var p = rec.pose;
    if (goal.direct) p.yaw = goal.yaw; else p.yaw += (goal.yaw - p.yaw) * k;
    p.pitch += (goal.pitch - p.pitch) * k;
    p.lid += (goal.lid - p.lid) * kl;
    p.dy += (goal.dy - p.dy) * kb;
    p.sq += (goal.sq - p.sq) * kb;
    p.tilt += (goal.tilt - p.tilt) * k;
  }
  /* One frame of the way back to rest, from wherever the motion left the face. */
  function settle(rec, t) {
    if (rec.news !== null) easeBack(rec, t);
    if (!rec.ease) return;
    var from = rec.ease.from, to = restPose(rec.def);
    var u = Math.min(1, (t - rec.ease.at) / SPEC.rig.rest.over), e = 1 - Math.pow(1 - u, 3);
    for (var key in to) rec.pose[key] = from[key] + (to[key] - from[key]) * e;
    if (u === 1) rec.ease = null;
  }
  function gesture(rec, t) {
    var g = rec.gesture;
    if (!g) return;
    if (g.start === null) g.start = t;
    if (t - g.start >= g.def.length) { rec.gesture = null; rec.extra = null; }
    else { var e = sample(g.def, t - g.start, rec.seed); rec.extra = { yaw: e.yaw, dy: e.dy, sq: e.sq, spinning: e.spinning }; }
  }
  function step(now) {
    raf = 0;
    var t = now / 1000;
    var dt = Math.min(0.05, Math.max(0.001, t - clock));
    clock = t;
    for (var i = live.length - 1; i >= 0; i--) {
      var rec = live[i], held = holds(rec);
      if (!held || (rec.news !== null && t - rec.news < SPEC.rig.rest.after)) act(rec, now, dt);
      else settle(rec, t);
      gesture(rec, t);
      draw(rec);
      if (held && isCalm(rec)) rest(rec);
    }
    if (live.length) raf = root.requestAnimationFrame(step);
  }
  function wake(rec) {
    if (live.indexOf(rec) === -1) live.push(rec);
    if (raf) return;
    clock = seconds();
    raf = root.requestAnimationFrame(step);
  }
  function rest(rec) {
    var i = live.indexOf(rec);
    if (i !== -1) live.splice(i, 1);
  }
  /* Avatars that are off screen stop costing frames. */
  var watcher = root.IntersectionObserver ? new root.IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var el = entries[i].target;
      el._seen = entries[i].isIntersecting;
      if (el._rec) el._sync();
    }
  }) : null;
  if (reduce) {
    var again = function () { for (var i = 0; i < all.length; i++) all[i]._sync(); };
    if (reduce.addEventListener) reduce.addEventListener('change', again); else if (reduce.addListener) reduce.addListener(again);
  }

  /* ---------- the element ---------- */

  var CSS =
    ':host{display:inline-block;flex:none;vertical-align:middle;line-height:0;' +
      '--_ink:var(--ink,#ededed);--_canvas:var(--canvas,#161616);--_danger:var(--danger,#f87171);' +
      '--_chief:var(--chief,#ededed);--_chief-eye:var(--chief-eye,#161616);--_chief-edge:var(--chief-edge,#ededed)}' +
    ':host([theme="dark"]){color-scheme:dark}' +
    ':host([theme="light"]){color-scheme:light;--_ink:var(--ink,#1c1c1c);--_canvas:var(--canvas,#d5d5d5);--_danger:var(--danger,#b61819);' +
      '--_chief:var(--chief,#fbfbfb);--_chief-eye:var(--chief-eye,#262626);--_chief-edge:var(--chief-edge,#787878)}' +
    ':host([hidden]){display:none}' +
    'svg{display:block;width:100%;height:100%;overflow:visible}' +
    '.body,.leaf{fill:var(--_body,var(--_ink))}' +
    'svg{--_object:color-mix(in oklab,var(--_body,var(--_ink)) 50%,var(--_ink));--_detail:color-mix(in oklab,var(--_body,var(--_ink)) 76%,var(--_canvas));--_dark:light-dark(var(--_ink),var(--_canvas))}' +
    '.wear{stroke-linejoin:round}' +
    '.lens{fill:none;stroke:var(--_object);stroke-width:2}' +
    '.white{fill:var(--_canvas)}' +
    '.pupil{fill:var(--_ink)}' +
    '.line{fill:none;stroke:var(--_canvas);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
    '.ring{fill:none;stroke:var(--invert,var(--_ink));stroke-width:1.6}' +
    '.chief :is(.body,.leaf){fill:var(--_chief-edge)}' +
    '.skin,:is(.chief,.logo) .pupil{fill:var(--_chief)}' +
    ':is(.chief,.logo) .white{fill:var(--_chief-eye)}' +
    ':is(.chief,.logo) .line{stroke:var(--_chief-eye)}';
  var shared = null;
  try {
    if (root.CSSStyleSheet && 'adoptedStyleSheets' in root.Document.prototype) { shared = new root.CSSStyleSheet(); shared.replaceSync(CSS); }
  } catch (e) { shared = null; }

  function svg(tag, attrs, parent) {
    var el = doc.createElementNS(SVG_NS, tag);
    for (var k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  function whiteShape(white, parent) {
    if (white.circle) return svg('circle', { r: white.circle }, parent);
    if (white.rect) return svg('rect', { x: -white.rect[0] / 2, y: -white.rect[1] / 2, width: white.rect[0], height: white.rect[1], rx: white.rect[2] }, parent);
    return svg('path', { d: white.path }, parent);
  }
  /* The words a drawing uses for its colours become the wearer's own two shades. */
  function dress(el) {
    ['fill', 'stroke'].forEach(function (key) {
      var word = el.getAttribute(key);
      if (word && word !== 'none') el.style.setProperty(key, 'var(--_' + word + ')');
    });
  }
  function on(el, name) { return el.hasAttribute(name) && el.getAttribute(name) !== 'false'; }

  class InkAvatarElement extends root.HTMLElement {
    static get observedAttributes() { return ['name', 'rank', 'state', 'asleep', 'size', 'shape', 'eyes', 'color', 'mono', 'theme', 'animated', 'follow', 'activity', 'wear']; }
    constructor() {
      super();
      this._rec = null;
      this._ready = false;
      this._seen = true;
      this._told = null;
      this._hearing = false;
      this._follow = undefined;
      this._shadow = this.attachShadow({ mode: 'open' });
      if (shared) this._shadow.adoptedStyleSheets = [shared];
      this._style = doc.createElement('style');
      this._shadow.appendChild(this._style);
    }
    connectedCallback() {
      if (all.indexOf(this) === -1) all.push(this);
      if (watcher) watcher.observe(this);
      this._ready = true;
      if (this._rec && rests && seconds() - this._rec.news > SPEC.rig.rest.after) { this._rec.news = null; this._rec.pose = poseOf(this._rec.def); }
      this._render(true);
      if (!this._hearing) this._told = this._tell();
      this._sync();
    }
    disconnectedCallback() {
      var i = all.indexOf(this);
      if (i !== -1) all.splice(i, 1);
      if (watcher) watcher.unobserve(this);
      this._ready = false;
      if (this._rec) rest(this._rec);
    }
    attributeChangedCallback(name, before, after) {
      if (before === after || !this._ready) return;
      if (name === 'follow') { if (after === 'pointer') bindPointer(); if (rests) this._sync(); return; }
      if (name === 'animated') { this._sync(); return; }
      this._render(name === 'state' || name === 'asleep');
      this._sync();
      if (this._hearing) return;
      this._hearing = true;
      Promise.resolve().then(this._hear.bind(this));
    }
    _tell() {
      var rec = this._rec;
      return { who: [this.getAttribute('name'), this.getAttribute('rank'), rec.shape, rec.eyes, rec.color, rec.wear].join('|'), news: rec.def.news };
    }
    /* Attributes land one by one, so what changed is read once they all have: another agent in the same place is a face that just came on, and no news. */
    _hear() {
      this._hearing = false;
      var rec = this._rec, before = this._told, after = this._told = this._tell();
      if (before.who !== after.who) { rec.news = null; if (rests) rec.pose = poseOf(rec.def); }
      else if (after.news && after.news !== before.news) rec.news = seconds();
      else return;
      rec.ease = null;
      this._sync();
    }
    /* What the avatar looks at: 'pointer', a CSS selector, an element, a point { x, y } in the viewport, or null. */
    get follow() { return this._follow === undefined ? this.getAttribute('follow') : this._follow; }
    set follow(value) {
      this._follow = value === undefined ? undefined : value || null;
      if (value === 'pointer') bindPointer();
      if (rests) this._sync();
    }
    /* The face this avatar has: { shape, eyes, color }, and what it wears. */
    get look() { return this._rec ? { shape: this._rec.shape, eyes: this._rec.eyes, color: this._rec.color, wear: this._rec.wear } : null; }
    get pose() { return this._rec ? this._rec.shown : null; }
    set pose(from) {
      if (!this._rec || !from) return;
      var p = this._rec.pose;
      for (var key in p) if (typeof p[key] === 'number') p[key] = from[key];
      draw(this._rec);
      if (rests && this._moves()) { this._rec.ease = null; this._sync(); }
    }
    get features() { return this._rec ? this._rec.feats.map(function (f) { return f.el; }) : []; }
    get body() { return this._svg ? this._svg.querySelector('.body') : null; }
    get leaf() { return this._svg ? this._svg.querySelector('.leaf') : null; }
    get worn() { return this._svg ? this._svg.querySelector('.wear') : null; }
    get skin() { return this._svg ? this._svg.querySelector('.skin') : null; }
    /* Play a one-shot gesture over the current state: 'nod', 'hop', 'shake', 'spin', or any other in the spec. */
    play(gesture) {
      var def = SPEC.gestures[gesture];
      if (def && this._rec && this._moves()) { this._rec.gesture = { def: def, start: null }; wake(this._rec); }
      return this;
    }
    _render(restart) {
      var name = this.getAttribute('name') || '';
      var rank = this.getAttribute('rank') || 'member';
      var given = SPEC.states[this.getAttribute('state')] ? this.getAttribute('state') : 'idle';
      /* Asleep is presence, not a state: it takes over the face and the motion, and keeps the state's ring. */
      var asleep = on(this, 'asleep') && !!SPEC.asleep;
      var state = asleep ? 'asleep' : given;
      var def = asleep ? SPEC.asleep : SPEC.states[given];
      var ringed = !!(def.ring || (asleep && SPEC.states[given].ring));
      var look = lookFor(name, rank);
      var shape = SPEC.silhouettes[this.getAttribute('shape')] ? this.getAttribute('shape') : look.shape;
      var eyes = SPEC.eyes[this.getAttribute('eyes')] ? this.getAttribute('eyes') : look.eyes;
      var asked = this.getAttribute('color');
      var color = on(this, 'mono') ? 'ink' : (asked === 'ink' || hueOf(asked)) ? asked : look.color;
      var size = parseFloat(this.getAttribute('size')) || 32;
      var wear = this.getAttribute('wear') || undefined;
      var sil = headOf(shape, wear), eye = SPEC.eyes[eyes], rig = SPEC.rig;
      var old = this._rec;
      var pose = old ? old.pose : poseOf(def);
      if (old && old.state !== state) pose.yaw = level(pose.yaw);

      this._style.textContent = (shared ? '' : CSS) + ':host{width:' + size + 'px;height:' + size + 'px}';
      if (this._svg) this._shadow.removeChild(this._svg);
      var label = (name || 'Agent') + ', ' + (asleep && given !== 'idle' ? def.label + ', ' + SPEC.states[given].label : def.label);
      var pale = color === 'ink' && !on(this, 'mono') && !def.body;
      var kind = pale ? 'chief' : LOGO.test(color) && !def.body ? 'logo' : undefined;
      var el = this._svg = svg('svg', { viewBox: '0 0 32 32', role: 'img', 'aria-label': label, focusable: 'false', 'class': kind });
      var hue = def.body ? 'var(--_' + def.body + ')' : hueOf(color, this.getAttribute('theme'));
      if (hue) el.style.setProperty('--_body', hue);
      if (this.getAttribute('activity')) svg('title', {}, el).textContent = (name || 'Agent') + ': ' + this.getAttribute('activity');
      var clip = svg('clipPath', { id: 'face' }, svg('defs', {}, el));
      svg('path', { d: sil.path }, clip);
      var rigEl = svg('g', {}, el);
      if (ringed) svg('path', { 'class': 'ring', d: sil.path, transform: 'translate(16 16) scale(' + rig.ring + ') translate(-16 -16)' }, rigEl);
      if (sil.leaf) {
        var leaf = svg('path', { 'class': 'leaf', d: sil.leaf }, rigEl);
        if (hue && !def.body) leaf.style.fill = leafOf(hue);
      }
      svg('path', { 'class': 'body', d: sil.path }, rigEl);
      if (pale) svg('path', { 'class': 'skin', d: sil.path, transform: 'translate(16 16) scale(' + rig.edge + ') translate(-16 -16)' }, rigEl);
      var faceEl = svg('g', { 'clip-path': 'url(#face)' }, rigEl);
      var feats = [];
      function feat(kind, ox, cls) {
        var g = svg('g', { 'class': cls }, faceEl);
        feats.push({ el: g, kind: kind, ox: ox, oy: sil.lift === undefined ? rig.eyeLift : sil.lift });
        return g;
      }
      if (def.face && SPEC.glyphs[def.face]) {
        [-rig.glyphOffset, rig.glyphOffset].forEach(function (ox) { svg('path', { 'class': 'line', d: SPEC.glyphs[def.face] }, feat('g', ox)); });
      } else {
        (eye.joined ? [0] : [-eye.offset, eye.offset]).forEach(function (ox) {
          var white = whiteShape(ox > 0 && eye.other ? eye.other.white : eye.white, feat('w', ox, 'white'));
          if (ox > 0 && eye.mirror) white.setAttribute('transform', 'scale(-1 1)');
        });
        (eye.single ? [0] : [-eye.offset, eye.offset]).forEach(function (ox) {
          svg('circle', { cy: eye.pupilY || 0, r: ox > 0 && eye.other ? eye.other.pupil : eye.pupil }, feat('p', ox, 'pupil'));
        });
      }
      /* Lenses stand on the eyes, so they turn with the head and stay open when it blinks. */
      (sil.lenses || []).forEach(function (ox) { svg('circle', { r: rig.lens }, feat('l', ox, 'lens')); });
      if (wear) {
        var stand = sil.wear || [0, rig.wear];
        var wearEl = svg('g', { 'class': 'wear', transform: 'translate(' + stand[0] + ' ' + stand[1] + ')' }, rigEl);
        partsOf(wear).forEach(function (part) { if (part.at.fill !== 'body') dress(svg(part.tag, part.at, wearEl)); });
      }
      this._shadow.appendChild(el);
      this._rec = {
        el: this, feats: feats, rig: rigEl, sil: sil, def: def, state: state, seed: look.seed,
        shape: shape, eyes: eyes, color: color, wear: wear, pose: pose,
        start: old && !restart && old.state === state ? old.start : null,
        gesture: old && old.state === state ? old.gesture : null, extra: null,
        news: old ? old.news : null, ease: old ? old.ease : null,
        query: null, target: null, retry: 0
      };
      if (old) rest(old);
      if (this.getAttribute('follow') === 'pointer') bindPointer();
      draw(this._rec);
    }
    /* Not when told to hold still, and not under reduced motion. */
    _animates() {
      return this.getAttribute('animated') !== 'false' && this._rec.state !== 'asleep' && typeof root.requestAnimationFrame === 'function' && !(reduce && reduce.matches);
    }
    _moves() { return this._ready && this._seen && this._animates(); }
    _sync() {
      var rec = this._rec;
      if (!rec || !this._ready) return;
      if (this._moves()) {
        if (holds(rec) && isCalm(rec) && !isAtRest(rec)) easeBack(rec, seconds());
        if (!holds(rec) || !isCalm(rec)) { wake(rec); return; }
      }
      rest(rec);
      if (this._animates() && !holds(rec)) return; /* only off screen, so it goes on from there */
      rec.pose = poseOf(rec.def); rec.extra = null; rec.gesture = null; rec.news = null; rec.ease = null;
      draw(rec);
    }
  }

  /* Every attribute is also a property, so frameworks that set properties (Vue, React 19) and plain scripts both work. */
  ['name', 'rank', 'state', 'size', 'shape', 'eyes', 'color', 'wear', 'theme', 'activity'].forEach(function (key) {
    Object.defineProperty(InkAvatarElement.prototype, key, {
      configurable: true,
      get: function () { return this.getAttribute(key); },
      set: function (v) { if (v === null || v === undefined || v === false) this.removeAttribute(key); else this.setAttribute(key, String(v)); }
    });
  });
  ['mono', 'asleep'].forEach(function (key) {
    Object.defineProperty(InkAvatarElement.prototype, key, {
      configurable: true,
      get: function () { return on(this, key); },
      set: function (v) { if (v && v !== 'false') this.setAttribute(key, ''); else this.removeAttribute(key); }
    });
  });
  Object.defineProperty(InkAvatarElement.prototype, 'animated', {
    configurable: true,
    get: function () { return this.getAttribute('animated') !== 'false'; },
    set: function (v) { if (v === false || v === 'false') this.setAttribute('animated', 'false'); else this.removeAttribute('animated'); }
  });

  api.Element = InkAvatarElement;
  Object.defineProperty(api, 'rests', {
    get: function () { return rests; },
    set: function (v) {
      rests = !!v;
      for (var i = 0; i < all.length; i++) all[i]._sync();
    }
  });
  api.use = function (spec) {
    SPEC = spec;
    worn = {};
    for (var i = 0; i < all.length; i++) { all[i]._render(true); all[i]._sync(); }
  };
  if (!root.customElements.get('ink-avatar')) root.customElements.define('ink-avatar', InkAvatarElement);
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
