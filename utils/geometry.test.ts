import assert from "node:assert/strict";
import { test } from "node:test";

import { boxOf, clampAxis, fitScale } from "./geometry.ts";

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

test("fitScale clamps content smaller than the viewport to 1 instead of magnifying", () => {
  assert.equal(
    fitScale({
      boxWidth: 100,
      boxHeight: 50,
      min: 0.25,
      usableHeight: 600,
      usableWidth: 800,
    }),
    1,
  );
});

test("fitScale shrinks content larger than the viewport and still respects the floor", () => {
  assert.equal(
    fitScale({
      boxWidth: 1600,
      boxHeight: 800,
      min: 0.25,
      usableHeight: 600,
      usableWidth: 800,
    }),
    0.5,
  );
  assert.equal(
    fitScale({
      boxWidth: 4000,
      boxHeight: 4000,
      min: 0.25,
      usableHeight: 600,
      usableWidth: 800,
    }),
    0.25,
  );
});

test("fitScale leaves scale at 1 when inset exhausts the usable size", () => {
  assert.equal(
    fitScale({
      boxWidth: 200,
      boxHeight: 200,
      min: 0.25,
      usableHeight: 0,
      usableWidth: 0,
    }),
    1,
  );
  assert.equal(
    fitScale({
      boxWidth: 200,
      boxHeight: 200,
      min: 0.25,
      usableHeight: -50,
      usableWidth: -50,
    }),
    1,
  );
});

test("fitScale ignores a non-positive axis so a small box is not minified to the floor", () => {
  assert.equal(
    fitScale({
      boxWidth: 320,
      boxHeight: 250,
      min: 0.25,
      usableHeight: -78,
      usableWidth: 1072,
    }),
    1,
  );
});

test("fitScale lets the usable axis alone decide the scale", () => {
  assert.equal(
    fitScale({
      boxWidth: 800,
      boxHeight: 200,
      min: 0.25,
      usableHeight: -78,
      usableWidth: 400,
    }),
    0.5,
  );
});

test("fitScale stays finite for degenerate content", () => {
  assert.equal(
    fitScale({
      boxWidth: 0,
      boxHeight: 0,
      min: 0.25,
      usableHeight: 0,
      usableWidth: 0,
    }),
    1,
  );
  assert.ok(
    Number.isFinite(
      fitScale({
        boxWidth: 1,
        boxHeight: 1,
        min: 0.25,
        usableHeight: 600,
        usableWidth: 800,
      }),
    ),
  );
});
