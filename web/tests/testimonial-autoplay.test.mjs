import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const source = ts.transpileModule(readFileSync(new URL("../src/components/skyi/testimonial-autoplay.ts", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const context = { exports: {} };
vm.runInNewContext(source, context);

function harness() {
  let now = 0, serial = 0, advances = 0;
  const tasks = new Map();
  const clock = {
    setTimeout(callback, delay) { const id = ++serial; tasks.set(id, { callback, at: now + delay }); return id; },
    clearTimeout(id) { tasks.delete(id); },
  };
  const autoplay = context.exports.createTestimonialAutoplay(() => advances++, clock);
  return { autoplay, tasks, get advances() { return advances; }, tick(ms) { now += ms; for (const [id, task] of [...tasks]) if (task.at <= now) { tasks.delete(id); task.callback(); } } };
}

test("a readable idle card waits 6.5 seconds and advances exactly once until settled", () => {
  const h = harness(); h.autoplay.sync(false);
  h.tick(6499); assert.equal(h.advances, 0);
  h.tick(1); assert.equal(h.advances, 1);
  h.tick(30000); assert.equal(h.advances, 1);
  h.autoplay.sync(false); h.tick(6500); assert.equal(h.advances, 2);
});
test("hover/focus or manual interaction cancels the old deadline and grants a full reading interval on return", () => {
  const h = harness(); h.autoplay.sync(false); h.tick(6000);
  h.autoplay.sync(true); h.tick(30000); assert.equal(h.advances, 0);
  h.autoplay.sync(false); h.tick(6499); assert.equal(h.advances, 0);
  h.tick(1); assert.equal(h.advances, 1);
});
test("repeated observer updates neither multiply timers nor extend an active deadline", () => {
  const h = harness(); h.autoplay.sync(false); h.tick(5000);
  for (let i = 0; i < 10; i++) h.autoplay.sync(false);
  assert.equal(h.tasks.size, 1); h.tick(1500); assert.equal(h.advances, 1);
});
test("suspended or reduced-motion state never arms an automatic turn", () => {
  const h = harness(); h.autoplay.sync(true); h.tick(65000);
  assert.equal(h.tasks.size, 0); assert.equal(h.advances, 0);
});
test("destroy cancels a pending turn and cannot be revived by late lifecycle events", () => {
  const h = harness(); h.autoplay.sync(false); h.tick(6000); h.autoplay.destroy();
  h.autoplay.sync(false); h.tick(65000);
  assert.equal(h.tasks.size, 0); assert.equal(h.advances, 0);
});
