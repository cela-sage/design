/*! ink-avatar 1.0 | a flat silhouette with a face on an implied sphere | framework-free custom element
    The character and its motion are data (the spec just below). This file only interprets that data.
    Use: <ink-avatar name="Wren" rank="member" state="working" size="32"></ink-avatar>
    The code is MIT. The faces it draws are all rights reserved, as BRAND.md in cela-sage/design says. */
(function (root) {
  'use strict';

  var SPEC = {
    "name": "ink-avatar",
    "version": 1,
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
      "sprout": {
        "path": "M7 4.5h18a7 7 0 0 1 7 7v9a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7v-9a7 7 0 0 1 7-7z",
        "leaf": "M14.8 5.6V3.4C14.8-1.6 18.4-4.6 25.2-4.6Q26.4-4.6 26.3-3.4C25.9 1.4 22.6 3.8 17.8 3.6V5.6z",
        "face": [
          15,
          11
        ],
        "base": 27.5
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
      }
    },
    "glyphs": {
      "arc": "M-3.6 1.8q3.6-5.4 7.2 0",
      "cross": "M-2.8-2.8l5.6 5.6m0-5.6l-5.6 5.6",
      "shut": "M-3.4-0.6q3.4 3 6.8 0"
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
      "lead": {
        "silhouettes": [
          "hex",
          "shield",
          "drop",
          "pill",
          "clover"
        ]
      },
      "member": {
        "silhouettes": [
          "hex",
          "shield",
          "drop",
          "pill",
          "clover"
        ]
      }
    },
    "rig": {
      "eyeLift": 1.5,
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
      "about": "Presence, not a state: an agent that is not running. Grey, eyes shut, still. It holds whatever state it had, and Needs you keeps its ring.",
      "label": "Offline",
      "face": "shut",
      "body": "asleep",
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

  /* ---------- who: one face per name, or a whole team dealt at once ---------- */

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
  /* Each trait is shuffled (seeded) and dealt in order: no two teammates share a colour until every colour is out. */
  function dealLooks(agents, seed) {
    var x = hashName('deal:' + (seed === undefined ? '' : seed)) || 1;
    function rnd() { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }
    function shuffled(list) {
      var a = list.slice();
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    }
    var colors = shuffled(Object.keys(SPEC.colors)), eyes = shuffled(Object.keys(SPEC.eyes));
    /* Roles that draw from the same silhouettes share one deck, so no two of them repeat a shape until every one is out. */
    var decks = {};
    function deckFor(silhouettes) {
      var key = silhouettes.join();
      return decks[key] || (decks[key] = { cards: shuffled(silhouettes), next: 0 });
    }
    var n = 0;
    return (agents || []).map(function (a) {
      var role = a && (a.rank || a.role);
      var own = roleOf(role);
      if (own.colors) return { shape: own.silhouettes[0], eyes: own.eyes[0], color: own.colors[0] };
      var deck = deckFor(own.silhouettes);
      var look = {
        shape: deck.cards[deck.next++ % deck.cards.length],
        eyes: eyes[n % eyes.length],
        color: colors[n % colors.length]
      };
      n += 1;
      return look;
    });
  }

  /* ---------- geometry: a face on an implied sphere, a body that leans and squashes ---------- */

  /* Where a face feature lands, and how much it foreshortens, when the head is turned (degrees). */
  function project(yaw, pitch, ox, oy, face) {
    var rx = face[0], ry = face[1];
    var a0 = Math.asin(ox / rx), b0 = Math.asin(oy / ry);
    var a = yaw * DEG + a0, b = pitch * DEG + b0;
    return {
      x: 16 + rx * Math.sin(a) * Math.cos(b),
      y: 16 - ry * Math.sin(b),
      sx: Math.max(0.04, Math.cos(a) / Math.cos(a0)),
      sy: Math.max(0.04, Math.cos(b) / Math.cos(b0)),
      tilt: -(Math.atan2(Math.sin(a), Math.cos(a)) / DEG) * Math.sin(b),
      front: Math.cos(a) * Math.cos(b) > 0.06
    };
  }
  /* kind: w = eye white, p = pupil, g = glyph (closed-eye arc or cross). */
  function place(kind, ox, oy, pose, face) {
    var yaw = pose.yaw, pitch = pose.pitch, lead = SPEC.rig.pupilLead;
    if (kind === 'p') { yaw += lead * Math.sin(yaw * DEG); pitch += lead * Math.sin(pitch * DEG); } /* pupils lead the turn */
    var pr = project(yaw, pitch, ox, oy, face);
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

  var api = {
    version: '1.0.0',
    get spec() { return SPEC; },
    look: function (name, role) { var l = lookFor(name, role); return { shape: l.shape, eyes: l.eyes, color: l.color }; },
    deal: dealLooks,
    states: function () { return Object.keys(SPEC.states); },
    use: function (spec) { SPEC = spec; },
    _sample: sample, _still: stillPose, _hop: hop
  };
  root.InkAvatar = api;
  if (typeof root.HTMLElement === 'undefined' || !root.customElements || !root.document) return;

  /* ---------- the loop: one for every avatar on the page ---------- */

  var doc = root.document;
  var all = [];        /* every connected element */
  var live = [];       /* the records being animated right now */
  var raf = 0, clock = 0;
  var pointer = null, pointerBound = false;
  var reduce = root.matchMedia ? root.matchMedia('(prefers-reduced-motion: reduce)') : null;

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
      var at = place(f.kind, f.ox, f.oy, pose, rec.sil.face);
      f.el.setAttribute('transform', at.t);
      f.el.style.opacity = at.show ? '' : '0';
    }
    rec.rig.setAttribute('transform', rigTransform(pose, rec.sil, !!rec.def.spin || !!(x && x.spinning)));
    rec.shown = pose;
  }
  function step(now) {
    raf = 0;
    var t = now / 1000;
    var dt = Math.min(0.05, Math.max(0.001, t - clock));
    clock = t;
    var S = SPEC.rig.springs, F = SPEC.rig.follow;
    var k = 1 - Math.exp(-dt * S.head), kl = 1 - Math.exp(-dt * S.lid), kb = 1 - Math.exp(-dt * S.body);
    for (var i = 0; i < live.length; i++) {
      var rec = live[i];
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
      var g = rec.gesture;
      if (g) {
        if (g.start === null) g.start = t;
        if (t - g.start >= g.def.length) { rec.gesture = null; rec.extra = null; }
        else { var e = sample(g.def, t - g.start, rec.seed); rec.extra = { yaw: e.yaw, dy: e.dy, sq: e.sq, spinning: e.spinning }; }
      }
      draw(rec);
    }
    if (live.length) raf = root.requestAnimationFrame(step);
  }
  function wake(rec) {
    if (live.indexOf(rec) === -1) live.push(rec);
    if (!raf) raf = root.requestAnimationFrame(step);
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
      '--_ink:var(--ink,#ededed);--_canvas:var(--canvas,#161616);--_danger:var(--danger,#f87171);--_asleep:var(--line-strong,#787878);' +
      '--_chief:var(--chief,#ededed);--_chief-eye:var(--chief-eye,#161616);--_chief-edge:var(--chief-edge,#ededed)}' +
    ':host([theme="light"]){--_ink:var(--ink,#1c1c1c);--_canvas:var(--canvas,#d5d5d5);--_danger:var(--danger,#b61819);--_asleep:var(--line-strong,#787878);' +
      '--_chief:var(--chief,#fbfbfb);--_chief-eye:var(--chief-eye,#262626);--_chief-edge:var(--chief-edge,#787878)}' +
    ':host([hidden]){display:none}' +
    'svg{display:block;width:100%;height:100%;overflow:visible}' +
    '.body{fill:var(--_body,var(--_ink))}' +
    '.white{fill:var(--_canvas)}' +
    '.pupil{fill:var(--_ink)}' +
    '.line{fill:none;stroke:var(--_canvas);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
    '.ring{fill:none;stroke:var(--invert,var(--_ink));stroke-width:1.6}' +
    '.chief .body{fill:var(--_chief-edge)}' +
    '.skin,.chief .pupil{fill:var(--_chief)}' +
    '.chief .white{fill:var(--_chief-eye)}' +
    '.chief .line{stroke:var(--_chief-eye)}' +
    '.danger .body{fill:var(--_danger)}' +
    '.asleep .body{fill:var(--_asleep)}';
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
  function on(el, name) { return el.hasAttribute(name) && el.getAttribute(name) !== 'false'; }

  class InkAvatarElement extends root.HTMLElement {
    static get observedAttributes() { return ['name', 'rank', 'state', 'asleep', 'size', 'shape', 'eyes', 'color', 'mono', 'theme', 'animated', 'follow', 'activity']; }
    constructor() {
      super();
      this._rec = null;
      this._ready = false;
      this._seen = true;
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
      this._render(true);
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
      if (name === 'follow') { if (after === 'pointer') bindPointer(); return; }
      if (name === 'animated') { this._sync(); return; }
      this._render(name === 'state' || name === 'asleep');
      this._sync();
    }
    /* What the avatar looks at: 'pointer', a CSS selector, an element, a point { x, y } in the viewport, or null. */
    get follow() { return this._follow === undefined ? this.getAttribute('follow') : this._follow; }
    set follow(value) {
      this._follow = value === undefined ? undefined : value || null;
      if (value === 'pointer') bindPointer();
    }
    /* The face this avatar has: { shape, eyes, color }. */
    get look() { return this._rec ? { shape: this._rec.shape, eyes: this._rec.eyes, color: this._rec.color } : null; }
    get pose() { return this._rec ? this._rec.shown : null; }
    set pose(from) {
      if (!this._rec || !from) return;
      var p = this._rec.pose;
      for (var key in p) if (typeof p[key] === 'number') p[key] = from[key];
      draw(this._rec);
    }
    get features() { return this._rec ? this._rec.feats.map(function (f) { return f.el; }) : []; }
    get body() { return this._svg ? this._svg.querySelector('.body') : null; }
    get skin() { return this._svg ? this._svg.querySelector('.skin') : null; }
    /* Play a one-shot gesture over the current state: 'nod', 'hop', 'shake', 'spin', or any other in the spec. */
    play(gesture) {
      var def = SPEC.gestures[gesture];
      if (def && this._rec && live.indexOf(this._rec) !== -1) this._rec.gesture = { def: def, start: null };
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
      var color = on(this, 'mono') ? 'ink' : (asked === 'ink' || SPEC.colors[asked]) ? asked : look.color;
      var size = parseFloat(this.getAttribute('size')) || 32;
      var sil = SPEC.silhouettes[shape], eye = SPEC.eyes[eyes], rig = SPEC.rig;
      var old = this._rec;
      var pose = old ? old.pose : stillPose(def);
      if (old && old.state !== state) pose.yaw = ((pose.yaw + 180) % 360 + 360) % 360 - 180;

      this._style.textContent = (shared ? '' : CSS) + ':host{width:' + size + 'px;height:' + size + 'px}';
      if (this._svg) this._shadow.removeChild(this._svg);
      var label = (name || 'Agent') + ', ' + (asleep && given !== 'idle' ? def.label + ', ' + SPEC.states[given].label : def.label);
      var pale = color === 'ink' && !on(this, 'mono') && !def.body;
      var el = this._svg = svg('svg', { viewBox: '0 0 32 32', role: 'img', 'aria-label': label, focusable: 'false', 'class': def.body || (pale ? 'chief' : undefined) });
      if (!asleep && color !== 'ink' && SPEC.colors[color]) {
        var hue = SPEC.colors[color];
        el.style.setProperty('--_body', 'var(--agent-' + color + ',' + (this.getAttribute('theme') === 'light' ? hue.light : hue.dark) + ')');
      }
      if (this.getAttribute('activity')) svg('title', {}, el).textContent = (name || 'Agent') + ': ' + this.getAttribute('activity');
      var clip = svg('clipPath', { id: 'face' }, svg('defs', {}, el));
      svg('path', { d: sil.path }, clip);
      var rigEl = svg('g', {}, el);
      if (ringed) svg('path', { 'class': 'ring', d: sil.path, transform: 'translate(16 16) scale(' + rig.ring + ') translate(-16 -16)' }, rigEl);
      svg('path', { 'class': 'body', d: sil.path }, rigEl);
      if (sil.leaf) svg('path', { 'class': 'body', d: sil.leaf }, rigEl);
      if (pale) svg('path', { 'class': 'skin', d: sil.path, transform: 'translate(16 16) scale(' + rig.edge + ') translate(-16 -16)' }, rigEl);
      var faceEl = svg('g', { 'clip-path': 'url(#face)' }, rigEl);
      var feats = [];
      function feat(kind, ox, cls) {
        var g = svg('g', { 'class': cls }, faceEl);
        feats.push({ el: g, kind: kind, ox: ox, oy: rig.eyeLift });
        return g;
      }
      if (def.face && SPEC.glyphs[def.face]) {
        [-rig.glyphOffset, rig.glyphOffset].forEach(function (ox) { svg('path', { 'class': 'line', d: SPEC.glyphs[def.face] }, feat('g', ox)); });
      } else {
        (eye.joined ? [0] : [-eye.offset, eye.offset]).forEach(function (ox) { whiteShape(eye.white, feat('w', ox, 'white')); });
        [-eye.offset, eye.offset].forEach(function (ox) { svg('circle', { cy: eye.pupilY || 0, r: eye.pupil }, feat('p', ox, 'pupil')); });
      }
      this._shadow.appendChild(el);
      this._rec = {
        el: this, feats: feats, rig: rigEl, sil: sil, def: def, state: state, seed: look.seed,
        shape: shape, eyes: eyes, color: color, pose: pose,
        start: old && !restart && old.state === state ? old.start : null,
        gesture: old && old.state === state ? old.gesture : null, extra: null,
        query: null, target: null, retry: 0
      };
      if (old) rest(old);
      if (this.getAttribute('follow') === 'pointer') bindPointer();
      draw(this._rec);
    }
    /* Decide whether this avatar moves right now: not when told to hold still, not under reduced motion, not off screen. */
    _sync() {
      var rec = this._rec;
      if (!rec || !this._ready) return;
      var still = this.getAttribute('animated') === 'false' || rec.state === 'asleep' || typeof root.requestAnimationFrame !== 'function' || (reduce && reduce.matches);
      if (still) {
        rest(rec);
        rec.pose = stillPose(rec.def); rec.extra = null; rec.gesture = null;
        draw(rec);
      } else if (this._seen) wake(rec);
      else rest(rec);
    }
  }

  /* Every attribute is also a property, so frameworks that set properties (Vue, React 19) and plain scripts both work. */
  ['name', 'rank', 'state', 'size', 'shape', 'eyes', 'color', 'theme', 'activity'].forEach(function (key) {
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
  api.use = function (spec) {
    SPEC = spec;
    for (var i = 0; i < all.length; i++) { all[i]._render(true); all[i]._sync(); }
  };
  if (!root.customElements.get('ink-avatar')) root.customElements.define('ink-avatar', InkAvatarElement);
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
