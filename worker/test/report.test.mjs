import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { generateMarkdown, pyFloatStr, pyRound } from "../src/report.js";

const root = new URL("../../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");

test("pyRound matches Python round() on binary edge cases", () => {
  const cases = [
    [11.35, 1, 11.3],
    [11.25, 1, 11.2],
    [2.5, 0, 2],
    [3.5, 0, 4],
    [-2.5, 0, -2],
    [0.125, 2, 0.12],
    [0.375, 2, 0.38],
    [99.95, 1, 100],
    [681 / 60, 1, 11.3],
  ];
  for (const [v, d, expected] of cases) assert.equal(pyRound(v, d), expected, `${v},${d}`);
});

test("generateMarkdown tolerates null delays and sparse history rows", () => {
  const snapshot = {
    scan_time: "2026-01-01T00:00:00+00:00", agency: "Test Transit", city: "Test City",
    transit_system: "Test System", region: "Test Region", source: "live",
    ghost_bus_rate_pct: 0.0, overall_on_time_pct: 0.0, total_scheduled_trips: 10,
    total_tracked_vehicles: 5, total_ghost_trips: 0,
    mean_delay_sec: null, median_delay_sec: null,
    delay_distribution: { early: 0, on_time: 0, minor_delay: 0, severe_delay: 0, ghost: 0, canceled: 0 },
    worst_routes_by_ghost: [], most_delayed_routes: [], route_metrics: [],
    sample_ghost_trips: [], headway_metrics: [],
  };
  const history = [
    { scan_time: "2026-01-01T00:00:00+00:00", mean_delay_sec: null },
    {
      scan_time: "2026-01-01T01:00:00+00:00", ghost_bus_rate_pct: 2.0, overall_on_time_pct: 60.0,
      total_scheduled_trips: 10, total_tracked_vehicles: 5, total_ghost_trips: 2, mean_delay_sec: 30.0,
    },
  ];
  const md = generateMarkdown(snapshot, history);
  assert.ok(md.includes("N/A"), "null delays render as N/A");
});

test("pyFloatStr matches Python str(float)", () => {
  assert.equal(pyFloatStr(40.0), "40.0");
  assert.equal(pyFloatStr(12.34), "12.34");
  assert.equal(pyFloatStr(0), "0.0");
  assert.equal(pyFloatStr(-5.0), "-5.0");
  assert.equal(pyFloatStr(1e16), "10000000000000000");
  assert.equal(pyFloatStr(0.1), "0.1");
});

function markdownSnap(rate, source = "live") {
  return {
    scan_time: "2026-01-01T00:00:00+00:00", agency: "A", city: "C",
    transit_system: "S", region: "R", source,
    ghost_bus_rate_pct: rate, overall_on_time_pct: 50.0, total_scheduled_trips: 10,
    total_tracked_vehicles: 5, total_ghost_trips: 0,
    mean_delay_sec: 10.0, median_delay_sec: 5.0,
    delay_distribution: { early: 0, on_time: 5, minor_delay: 0, severe_delay: 0, ghost: 0, canceled: 0 },
    worst_routes_by_ghost: [], most_delayed_routes: [], route_metrics: [],
    sample_ghost_trips: [], headway_metrics: [],
  };
}

test("status badge switches at the 5 and 15 percent boundaries", () => {
  assert.ok(generateMarkdown(markdownSnap(4.9)).includes("HEALTHY"));
  assert.ok(generateMarkdown(markdownSnap(5.0)).includes("ELEVATED GHOSTS"));
  assert.ok(generateMarkdown(markdownSnap(15.0)).includes("CRITICAL GHOSTING"));
});

test("sample snapshots carry the sample source label", () => {
  assert.ok(generateMarkdown(markdownSnap(1.0, "sample")).includes("SAMPLE feed"));
  assert.ok(generateMarkdown(markdownSnap(1.0, "live")).includes("live GTFS-RT feed"));
});

// The committed RELIABILITY-*.md files were rendered by src/reporter.py from
// the committed data files; the JS port must reproduce them byte-for-byte.
test("generateMarkdown reproduces committed reports from committed data", () => {
  const markets = ["twin-cities", "atlanta", "boston", "denver", "philly", "seattle", "toronto"];
  for (const m of markets) {
    const latest = JSON.parse(read(`data/latest/${m}.json`));
    const history = JSON.parse(read(`data/history/${m}.json`));
    assert.equal(generateMarkdown(latest, history), read(`RELIABILITY-${m}.md`), m);
  }
  const latest = JSON.parse(read("data/latest.json"));
  const history = JSON.parse(read("data/history.json"));
  assert.equal(generateMarkdown(latest, history), read("RELIABILITY.md"), "root");
});
