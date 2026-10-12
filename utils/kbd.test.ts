import assert from "node:assert/strict";
import { test } from "node:test";

import { keycaps, tipParts, tipText } from "./kbd.ts";

test("words become glyphs and anything else is one cap as typed", () => {
  assert.deepEqual(keycaps(" cmd  Shift z "), ["⌘", "⇧", "z"]);
  assert.deepEqual(keycaps("escape esc space"), ["esc", "esc", "space"]);
});

test("a tip splits into text and key groups", () => {
  assert.deepEqual(tipParts("Comment · {cmd K} or hold {C}"), ["Comment · ", ["⌘", "K"], " or hold ", ["C"]]);
  assert.deepEqual(tipParts("{esc} shrinks it"), [["esc"], " shrinks it"]);
  assert.deepEqual(tipParts("Plain"), ["Plain"]);
});

test("the plain text joins each group's glyphs", () => {
  assert.equal(tipText("Redo · {cmd shift Z}"), "Redo · ⌘⇧Z");
});
