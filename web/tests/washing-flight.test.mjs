import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = readFileSync(new URL("../src/components/skyi/washing-drone-path.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } });
const exports = {};
vm.runInNewContext(compiled.outputText, { exports, require: () => ({}) });
const { fitWashingAircraft } = exports;

test("open airspace retains the intended position and size", () => {
  const aircraft = fitWashingAircraft([], 196, 320, 240, 390);
  assert.equal(aircraft.x, 196);
  assert.equal(aircraft.size, 240);
});

test("the aircraft uses a clear side lane when the route crosses text", () => {
  const heading = { left: 70, right: 365, top: 260, bottom: 390 };
  const aircraft = fitWashingAircraft([heading], 196, 320, 240, 390);
  assert.ok(aircraft.size >= 28);
  assert.ok(aircraft.x + aircraft.size / 2 <= heading.left - 8);
});

test("the canvas cannot cross a full-width control or the social rail", () => {
  const control = { left: 0, right: 310, top: 220, bottom: 380 };
  assert.equal(fitWashingAircraft([control], 250, 320, 140, 310).size, 0);
  const aircraft = fitWashingAircraft([], 284, 130, 140, 310);
  assert.ok(aircraft.x + aircraft.size / 2 < 310);
});
