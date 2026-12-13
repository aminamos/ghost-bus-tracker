import { test } from "node:test";
import assert from "node:assert/strict";
import { buildArchiveFiles, commitFilesToGitHub, pyJsonStringify } from "../src/github_archive.js";

test("pyJsonStringify matches Python float and ascii conventions", () => {
  const entry = {
    scan_time: "2026-10-21T22:30:36.612000+00:00",
    ghost_bus_rate_pct: 5.39,
    overall_on_time_pct: 0,
    total_scheduled_trips: 482,
    mean_delay_sec: 0,
    city: "Minneapolis–Saint Paul, MN",
  };
  // json.dump(..., indent=2): floats keep .0, non-ASCII escaped.
  assert.equal(
    pyJsonStringify([entry], true),
    '[\n  {\n    "scan_time": "2026-10-21T22:30:36.612000+00:00",\n    "ghost_bus_rate_pct": 5.39,\n    "overall_on_time_pct": 0.0,\n    "total_scheduled_trips": 482,\n    "mean_delay_sec": 0.0,\n    "city": "Minneapolis\\u2013Saint Paul, MN"\n  }\n]',
  );
  // model_dump_json(indent=2): raw UTF-8.
  assert.ok(pyJsonStringify(entry, false).includes("Minneapolis–Saint Paul"));
});

test("buildArchiveFiles strips decorations, keeps full history, mirrors twin-cities", () => {
  const latest = {
    scan_time: "2026-10-21T22:30:36.045000+00:00",
    agency: "Metro Transit (Twin Cities)",
    city: "Minneapolis–Saint Paul, MN",
    transit_system: "Metro Transit",
    region: "Twin Cities Metropolitan Area, Minnesota",
    source: "live",
    total_scheduled_trips: 10,
    total_tracked_vehicles: 8,
    total_ghost_trips: 2,
    ghost_bus_rate_pct: 20,
    overall_on_time_pct: 50,
    mean_delay_sec: 0,
    median_delay_sec: 0,
    delay_distribution: { early: 0, on_time: 8, minor_delay: 0, severe_delay: 0, ghost: 2, canceled: 0 },
    worst_routes_by_ghost: [],
    most_delayed_routes: [],
    headway_metrics: [],
    sample_ghost_trips: [],
    live: true,
    stale: false,
    coverage_details: { x: 1 },
  };
  const history = Array.from({ length: 600 }, (_, i) => ({
    scan_time: `2026-10-21T00:${String(i % 60).padStart(2, "0")}:00+00:00`,
    ghost_bus_rate_pct: 1,
    overall_on_time_pct: 2,
    total_scheduled_trips: 3,
    total_tracked_vehicles: 4,
    total_ghost_trips: 5,
    mean_delay_sec: 6,
  }));
  const files = buildArchiveFiles([{ id: "twin-cities", latest, history }]);
  assert.deepEqual(Object.keys(files).sort(), [
    "RELIABILITY-twin-cities.md",
    "RELIABILITY.md",
    "data/history.json",
    "data/history/twin-cities.json",
    "data/latest.json",
    "data/latest/twin-cities.json",
  ]);
  const saved = JSON.parse(files["data/latest.json"]);
  assert.equal("live" in saved, false);
  assert.equal("stale" in saved, false);
  assert.equal("coverage_details" in saved, false);
  assert.equal(JSON.parse(files["data/history.json"]).length, 600);
  assert.ok(files["data/latest.json"].includes('"ghost_bus_rate_pct": 20.0'));
});

test("pyJsonStringify formats nested containers, booleans, and nulls", () => {
  const value = { a: [1, 2], b: { c: true, d: null }, e: [], f: {}, g: 0 };
  assert.equal(
    pyJsonStringify(value, false),
    [
      "{",
      '  "a": [',
      "    1,",
      "    2",
      "  ],",
      '  "b": {',
      '    "c": true,',
      '    "d": null',
      "  },",
      '  "e": [],',
      '  "f": {},',
      '  "g": 0',
      "}",
    ].join("\n"),
  );
});

function fakeGitHub({ treeSha }) {
  const calls = [];
  const fetchImpl = async (url, opts = {}) => {
    const path = String(url).replace("https://api.github.com", "");
    const body = opts.body ? JSON.parse(opts.body) : {};
    calls.push(`${opts.method} ${path}`);
    let payload = {};
    if (path.endsWith("/git/blobs")) payload = { sha: `blob-${body.content}` };
    else if (path.includes("/git/ref/")) payload = { object: { sha: "head1" } };
    else if (opts.method === "GET" && /\/git\/commits\/[^/]+$/.test(path)) payload = { tree: { sha: "tree1" } };
    else if (path.endsWith("/git/trees")) payload = { sha: treeSha(body) };
    else if (path.endsWith("/git/commits")) payload = { sha: "commit1" };
    else if (path.includes("/git/refs/")) payload = { object: { sha: "commit1" } };
    return { ok: true, json: async () => payload, text: async () => "" };
  };
  return { fetchImpl, calls };
}

test("commitFilesToGitHub creates blobs, tree, commit, and ref update", async () => {
  const { fetchImpl, calls } = fakeGitHub({ treeSha: () => "tree2" });
  const result = await commitFilesToGitHub({
    token: "t",
    files: { "data/x.json": "content-x" },
    message: "msg",
    fetchImpl,
  });
  assert.deepEqual(result, { committed: true, sha: "commit1", files: 1 });
  assert.ok(calls.some((c) => c.startsWith("POST /repos/aminamos/ghost-bus-tracker/git/blobs")));
  assert.ok(calls.some((c) => c.startsWith("PATCH /repos/aminamos/ghost-bus-tracker/git/refs/")));
});

test("commitFilesToGitHub guards missing token and empty file sets", async () => {
  const fetchImpl = async () => { throw new Error("must not fetch"); };
  await assert.rejects(
    commitFilesToGitHub({ token: "", files: { "a.txt": "x" }, message: "m", fetchImpl }),
    /GITHUB_TOKEN/,
  );
  const empty = await commitFilesToGitHub({
    token: "t", files: {}, message: "m", fetchImpl,
  });
  assert.deepEqual(empty, { committed: false, reason: "no files", files: 0 });
});

test("commitFilesToGitHub surfaces GitHub HTTP errors with status and body", async () => {
  const fetchImpl = async () => ({
    ok: false,
    status: 500,
    text: async () => "boom",
    json: async () => ({}),
  });
  await assert.rejects(
    commitFilesToGitHub({ token: "t", files: { "a.txt": "x" }, message: "m", fetchImpl }),
    /500: boom/,
  );
});

test("commitFilesToGitHub no-ops when the tree matches HEAD", async () => {
  const { fetchImpl, calls } = fakeGitHub({ treeSha: () => "tree1" });
  const result = await commitFilesToGitHub({
    token: "t",
    files: { "data/x.json": "content-x" },
    message: "msg",
    fetchImpl,
  });
  assert.deepEqual(result, { committed: false, reason: "unchanged", files: 1 });
  assert.ok(!calls.some((c) => c.startsWith("PATCH")));
});
