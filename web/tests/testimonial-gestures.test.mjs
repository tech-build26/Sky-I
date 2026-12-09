import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const source = ts.transpileModule(readFileSync(new URL("../src/components/skyi/testimonial-gestures.ts", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const context = { exports: {} };
vm.runInNewContext(source, context);
const { wrap, testimonialStep, shouldTurn } = context.exports;

test("ten successive swipes in either direction visit every quote and return to the start", () => {
  for (const direction of [-1, 1]) {
    let index = 0;
    const visited = new Set();
    for (let i = 0; i < 10; i++) { visited.add(index); index = testimonialStep(index, direction, 10); }
    assert.equal(visited.size, 10);
    assert.equal(index, 0);
    assert.equal(testimonialStep(testimonialStep(0, direction, 10), -direction, 10), 0);
  }
});
test("short incidental movement stays put while deliberate swipes and fast flicks turn a card", () => {
  for (const direction of [-1, 1]) {
    assert.equal(shouldTurn(direction * 12, 15, 320), false);
    assert.equal(shouldTurn(direction * 35, 400, 320), false);
    assert.equal(shouldTurn(direction * 35, 40, 320), true);
    assert.equal(shouldTurn(direction * 50, 1000, 320), true);
    assert.equal(shouldTurn(direction * 60, 1000, 720), false);
    assert.equal(shouldTurn(direction * 110, 1000, 720), true);
  }
});
test("logo-loop drag positions wrap continuously in both directions, including multiple cycles", () => {
  const duration = 313285.714;
  for (const position of [-duration * 8 - 10, -10, 0, 10, duration, duration * 9 + 10]) {
    const normalised = wrap(position, duration);
    assert.ok(normalised >= 0 && normalised < duration);
    assert.ok(Math.abs(wrap(position + duration, duration) - normalised) < .000001);
  }
});
