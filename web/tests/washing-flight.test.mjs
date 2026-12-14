import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = readFileSync(new URL("../src/components/skyi/washing-drone-path.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } });
const exports = {};
const clamp = (value, min, max) => Math.min(max, Math.max(value, min));
const smooth = value => {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};
vm.runInNewContext(compiled.outputText, { exports, require: () => ({ clamp, smooth }) });
const { measureWashingPath, washingPathPoint } = exports;

// Geometry from the service page, independent of animated reveal transforms.
function route(width, height, expanded = false) {
  const compact = width < 768;
  const header = compact ? 78 : 104;
  const right = compact ? width : width - 74;
  const edge = compact ? Math.max(105, width * .31) : Math.max(186, width * .21);
  const extra = expanded ? 220 : 0;
  const rect = (left, top, height, width = 0) => ({
    getBoundingClientRect: () => ({ left, top, bottom: top + height, width, height }),
  });
  const elements = {
    '[data-washing-airspace="meta"]': rect(edge, 990, 130),
    '[data-washing-airspace="facade"]': rect(0, 1430, compact ? 480 : 660),
    "#washing-building-study": rect(edge, 2180, 850),
    'details[open] [data-washing-airspace="open-study"]': expanded && rect(edge, 2300, 600),
    "#washing-brief [data-washing-route-column]": rect(edge, 3200, 700),
    '[data-washing-airspace="questions"]': rect(compact ? edge : width * .26, 4100, 620 + extra),
    "#washing-enquiry [data-washing-route-column]": rect(compact ? edge : width * .28, 4950 + extra, 600),
  };
  const main = { ...rect(0, 0, 5620 + extra), querySelector: selector => elements[selector] };
  const hero = compact ? rect(10, 660, 216, width - 30) : rect(width * .48, 310, 410, width * .48);
  return { ...measureWashingPath(main, hero, width, height, header, right, 0), header, right, edge };
}

for (const [width, height, minimum] of [[1440, 900, 275], [844, 390, 155], [390, 844, 110], [320, 256, 95]]) {
  test(`continuous, visible flight in both directions at ${width} x ${height}`, () => {
    for (const expanded of [false, true]) {
      const { points, end, header, right } = route(width, height, expanded);
      for (const direction of [1, -1]) {
        let previous;
        for (let offset = 0; offset <= end - points[0].scroll; offset++) {
          const scroll = direction === 1 ? points[0].scroll + offset : end - offset;
          const point = washingPathPoint(points, scroll);
          assert.ok(point.size >= minimum);
          assert.ok(point.y - point.size * .30 >= header && point.y + point.size * .30 <= height);
          assert.ok(point.x - point.size / 2 >= 0 && point.x + point.size / 2 <= right);
          if (previous) {
            assert.ok(Math.abs(point.size - previous.size) < 2);
            assert.ok(Math.hypot(point.x - previous.x, point.y - previous.y) < 3);
          }
          previous = point;
        }
      }
    }
  });
}

test("crosses the facade once and holds its full enquiry size through the closing links", () => {
  for (const expanded of [false, true]) {
    const { points, end } = route(1440, 900, expanded);
    const at = scroll => washingPathPoint(points, scroll);
    assert.ok(at(0).x > 900 && at(2200).x < 300);
    const invitation = at(end - 1080);
    assert.ok(invitation.size > 370);
    for (let scroll = end - 1080; scroll < end; scroll += 4) {
      assert.equal(at(scroll).size, invitation.size);
      assert.ok(at(scroll).x + at(scroll).size / 2 < 1440 * .28);
    }
  }
});
