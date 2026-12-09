import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const source = ts.transpileModule(readFileSync(new URL("../src/content/skyi-window-washing.ts", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const context = { exports: {}, URLSearchParams };
vm.runInNewContext(source, context);
const { getWindowWashingBrief, windowWashing } = context.exports;
const params = (values = windowWashing.brief.map(group => group.options[0])) => new URLSearchParams({ service: "window-washing", ...Object.fromEntries(windowWashing.brief.map((group, i) => [group.name, values[i]])) });

test("all 27 native worksheet combinations survive URL encoding and seed a useful brief", () => {
  for (const glazing of windowWashing.brief[0].options) for (const surroundings of windowWashing.brief[1].options) for (const frequency of windowWashing.brief[2].options) {
    const values = [glazing, surroundings, frequency];
    const result = getWindowWashingBrief(new URLSearchParams(params(values).toString()));
    values.forEach(value => assert.ok(result.includes(value)));
    assert.ok(result.includes("Site location:"));
    assert.ok(result.length < 2000);
  }
});
test("plain service links and incomplete worksheets never inject partial briefs", () => {
  assert.equal(getWindowWashingBrief(new URLSearchParams("service=window-washing")), "");
  for (const group of windowWashing.brief) { const input = params(); input.delete(group.name); assert.equal(getWindowWashingBrief(input), ""); }
});
test("unknown and hostile query values cannot become enquiry content", () => {
  for (const group of windowWashing.brief) for (const value of ["unrecognised", "<script>alert(1)</script>", "x".repeat(10000), ""]) {
    const input = params(); input.set(group.name, value); assert.equal(getWindowWashingBrief(input), "");
  }
});
test("other service enquiries do not receive window washing copy", () => {
  const input = params(); input.set("service", "internal-inspections"); assert.equal(getWindowWashingBrief(input), "");
});
