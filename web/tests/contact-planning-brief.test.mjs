import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const source = ts.transpileModule(readFileSync(new URL("../src/content/skyi-planning.ts", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const context = { exports: {}, URLSearchParams };
vm.runInNewContext(source, context);
const { getInspectionPlanningBrief, skyIPlanning } = context.exports;
const params = (values = skyIPlanning.map(group => group.options[0])) => new URLSearchParams(Object.fromEntries(skyIPlanning.map((group, i) => [group.name, values[i]])));

test("all 27 planning combinations transfer to the standalone contact enquiry", () => {
  for (const view of skyIPlanning[0].options) for (const conditions of skyIPlanning[1].options) for (const evidence of skyIPlanning[2].options) {
    const values = [view, conditions, evidence];
    const brief = getInspectionPlanningBrief(new URLSearchParams(params(values).toString()));
    values.forEach(value => assert.ok(brief.includes(value)));
    assert.ok(brief.includes("Site / asset:") && brief.length < 2000);
  }
});

test("empty, incomplete and unrecognised choices cannot seed free text", () => {
  assert.equal(getInspectionPlanningBrief(new URLSearchParams()), "");
  for (const group of skyIPlanning) {
    const incomplete = params(); incomplete.delete(group.name);
    assert.equal(getInspectionPlanningBrief(incomplete), "");
    for (const value of ["", "unrecognised", "<script>alert(1)</script>", "a".repeat(10000)]) {
      const invalid = params(); invalid.set(group.name, value);
      assert.equal(getInspectionPlanningBrief(invalid), "");
    }
  }
});

test("unrelated query strings and repeated parameters do not become message content", () => {
  const input = params(); input.set("message", "Untrusted free text"); input.append("view", "Untrusted duplicate");
  const brief = getInspectionPlanningBrief(input);
  assert.ok(brief.includes(skyIPlanning[0].options[0]));
  assert.ok(!brief.includes("Untrusted"));
});
