import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { activityTicket } from "../scripts/ticket.mjs";

const days = Array.from({ length: 365 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
  contributionCount: 0,
}));

test("ticket uses the latest 364 days, including a partial last calendar week", () => {
  const history = structuredClone(days);
  history[0].contributionCount = 100;
  history[1].contributionCount = 3;
  history[364].contributionCount = 4;
  const chart = activityTicket([
    { contributionDays: history.slice(0, -1) },
    { contributionDays: history.slice(-1) },
  ], [{fork: true}, {private: true}, {fork: false}, {fork: false}]);

  assert.match(chart, /02 JAN 2026 to 31 DEC 2026/);
  assert.match(chart, /7 contributions on 2 days. 2 public repositories/);
  assert.equal(chart.match(/<title>Week /g).length, 52);
  assert.match(chart, /Week 1: 3/);
  assert.match(chart, /#fa4927"><title>Week 52: 4/);
});

test("empty weeks render without division by zero and missing history fails closed", () => {
  const chart = activityTicket([{ contributionDays: days }], []);
  assert.doesNotMatch(chart, /NaN|Infinity/);
  assert.throws(() => activityTicket([], []), /52 weeks/);
});

test("README artwork is local and the postcard respects reduced motion", async () => {
  const md = await readFile("README.md", "utf8");
  const paths = [...md.matchAll(/(?:src="|\()(assets\/[\w-]+\.svg)/g)].map(m => m[1]);
  assert.ok(paths.includes("assets/patna.svg") && paths.includes("assets/rhythm.svg"));
  for (const path of paths) {
    const svg = await readFile(path, "utf8");
    assert.doesNotMatch(svg, /<script|href="(?!#)|url\((?!#)/i);
    if (svg.includes("@keyframes")) {
      assert.match(svg, /prefers-reduced-motion:no-preference/);
      assert.match(svg, /#still:target/);
      assert.ok(md.includes(`media="(prefers-reduced-motion: reduce)" srcset="${path}#still"`));
    }
  }
});
