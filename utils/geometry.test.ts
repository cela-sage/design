import assert from "node:assert/strict";
import { test } from "node:test";

import { boxOf, clampAxis } from "./geometry.ts";

test("boxOf unions two HTML-like entries", () => {
  assert.deepEqual(
    boxOf([
      {
        offsetHeight: 40,
        offsetLeft: 10,
        offsetTop: 20,
        offsetWidth: 30,
      },
      {
        offsetHeight: 10,
        offsetLeft: 5,
        offsetTop: 50,
        offsetWidth: 10,
      },
    ]),
    { maxX: 40, maxY: 60, minX: 5, minY: 20 },
  );
});

test("clampAxis keeps an in-range pan and centres a smaller world", () => {
  assert.equal(
    clampAxis({ max: 2000, min: 0, pan: -400, size: 800, zoom: 1 }),
    -400,
  );
  assert.equal(
    clampAxis({ max: 100, min: 0, pan: 0, size: 800, zoom: 1 }),
    350,
  );
});

test("clampAxis yields NaN when a bound is NaN", () => {
  assert.ok(
    Number.isNaN(
      clampAxis({ max: 100, min: Number.NaN, pan: 0, size: 800, zoom: 1 }),
    ),
  );
});
