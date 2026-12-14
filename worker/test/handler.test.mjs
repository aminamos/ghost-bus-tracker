import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import gtfsBindings from "gtfs-realtime-bindings";
import worker from "../src/index.js";

const FeedMessage = gtfsBindings.transit_realtime.FeedMessage;

function encodeFeed(entity) {
  return FeedMessage.encode(
    FeedMessage.create({
      header: { gtfsRealtimeVersion: "2.0", incrementality: 0, timestamp: 1792695208 },
      entity,
    }),
  ).finish();
}

async function runScheduled(cron, env) {
  const ctx = { promise: null, waitUntil(p) { this.promise = p; } };
  await worker.scheduled({ cron }, env, ctx);
  if (ctx.promise) await ctx.promise;
  return ctx;
}

// Handler paths under test need no storage or network. The dashboard and
// latest paths reach the GitHub fallback fetch, so stub caches and fetch
// to keep every call local.
const originalFetch = globalThis.fetch;
const originalCaches = globalThis.caches;

beforeEach(() => {
  globalThis.caches = {
    default: {
      match: async () => undefined,
      put: async () => {},
      delete: async () => true,
    },
  };
  globalThis.fetch = async () => new Response("not found", { status: 404 });
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalCaches === undefined) delete globalThis.caches;
  else globalThis.caches = originalCaches;
});

function call(path, env = {}, init = {}) {
  return worker.fetch(new Request(`https://example.test${path}`, init), env, {});
}

test("health reports ok with storage flags", async () => {
  const res = await call("/health");
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "ok");
  assert.equal(body.supported_markets.length, 108);
  assert.equal(body.storage.r2, false);
  assert.equal(body.storage.d1, false);
});

test("markets lists every preset and alias", async () => {
  const res = await call("/api/markets");
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.markets.length, 108);
  assert.equal(body.aliases.mpls, "twin-cities");
});

test("catalog filters by query and country, then caps at limit", async () => {
  const byQuery = await (await call("/api/catalog?q=broward&limit=1")).json();
  assert.equal(byQuery.feeds.length, 1);
  assert.ok(byQuery.total_matching >= 1);

  const res = await call("/api/catalog?country=France");
  assert.equal(res.status, 200);
  const byCountry = await res.json();
  assert.ok(byCountry.total_matching > 0);
  assert.ok(byCountry.feeds.every((f) => f.country === "France"));
});

test("unknown city is a 404 on APIs but falls back on the dashboard", async () => {
  const api = await call("/api/latest?city=atlantis");
  assert.equal(api.status, 404);
  assert.match((await api.json()).error, /atlantis/);

  const page = await call("/?city=atlantis");
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Ghost Bus Tracker/);
});

test("latest serves the bundled snapshot when storage is empty", async () => {
  const res = await call("/api/latest?city=twin-cities");
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.live, false);
  assert.equal(body.stale, true);
  assert.equal(typeof body.agency, "string");
});

test("scan and archive endpoints enforce method and token guards", async () => {
  assert.equal((await call("/api/scan")).status, 405);
  assert.equal((await call("/api/scan", {}, { method: "POST" })).status, 503);
  assert.equal(
    (await call("/api/scan", { SCAN_TOKEN: "sekret" }, { method: "POST" })).status,
    401,
  );

  assert.equal((await call("/api/archive")).status, 405);
  assert.equal((await call("/api/archive", {}, { method: "POST" })).status, 503);
  assert.equal(
    (await call("/api/archive", { SCAN_TOKEN: "sekret" }, {
      method: "POST",
      headers: { "X-Scan-Token": "sekret" },
    })).status,
    503,
  );
});

test("departures and routes proxies validate city and stop", async () => {
  assert.equal((await call("/api/departures?stop=abc")).status, 400);
  assert.equal((await call("/api/departures?city=boston")).status, 400);
  assert.equal((await call("/api/routes?city=boston")).status, 400);
});

test("scheduled scan tick survives all markets failing", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("x", { status: 502 }); };
  await runScheduled("*/30 * * * *", {});
  assert.ok(calls > 0, "feeds were attempted");
});

test("scheduled scan tick persists a successful market to R2 and D1", async () => {
  const vp = encodeFeed([{
    id: "e1",
    vehicle: {
      vehicle: { id: "V1" },
      trip: { tripId: "T1", routeId: "9" },
      position: { latitude: 44.9, longitude: -93.1 },
    },
  }]);
  const tu = encodeFeed([{
    id: "a",
    tripUpdate: {
      trip: { tripId: "T1", routeId: "9" },
      vehicle: { id: "V1" },
      stopTimeUpdate: [{ stopSequence: 1, departure: { delay: 60 } }],
    },
  }]);
  globalThis.fetch = async (url) => {
    if (!String(url).includes("svc.metrotransit.org")) {
      return new Response("x", { status: 404 });
    }
    return new Response(String(url).includes("tripupdates") ? tu : vp, { status: 200 });
  };
  const puts = [];
  const runs = [];
  const env = {
    SNAPSHOT_BUCKET: { put: async (key) => { puts.push(key); } },
    HISTORY_DB: {
      prepare: () => ({ bind: (...args) => ({ run: async () => { runs.push(args); } }) }),
    },
  };
  await runScheduled("*/30 * * * *", env);
  assert.ok(puts.includes("snapshots/twin-cities/latest.json"));
  assert.equal(runs.length, 1);
  assert.equal(runs[0][0], "twin-cities");
});

test("scheduled archive tick skips cleanly without a GitHub token", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("x", { status: 404 }); };
  await runScheduled("17 7 * * *", {});
  assert.equal(calls, 0);
});

test("scheduled archive tick with a token makes no GitHub calls when no market is live", async () => {
  const urls = [];
  globalThis.fetch = async (url) => { urls.push(String(url)); return new Response("x", { status: 404 }); };
  await runScheduled("17 7 * * *", { GITHUB_TOKEN: "t" });
  assert.ok(urls.length > 0, "storage fallback was consulted");
  assert.ok(urls.every((u) => !u.includes("api.github.com")));
});

test("latest serves an edge-cached store entry without upstream reads for that market", async () => {
  const cached = { agency: "Cached Transit", transit_system: "Cached", city: "Cache City", scan_time: "t0" };
  globalThis.caches = {
    default: {
      match: async (req) => (String(req.url).includes("store/latest/twin-cities.json")
        ? new Response(JSON.stringify({ data: cached, live: true }))
        : undefined),
      put: async () => {},
      delete: async () => true,
    },
  };
  const res = await call("/api/latest?city=twin-cities");
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.agency, "Cached Transit");
  assert.equal(body.live, true);
});

test("history API reads the full D1 series while assembly reads a capped query", async () => {
  const sqls = [];
  const binds = [];
  const rows = [
    { scan_time: "2026-01-02T00:00:00+00:00", ghost_bus_rate_pct: 2 },
    { scan_time: "2026-01-01T00:00:00+00:00", ghost_bus_rate_pct: 1 },
  ];
  const env = {
    HISTORY_DB: {
      prepare: (sql) => {
        sqls.push(sql);
        return {
          bind: (...args) => {
            binds.push(args);
            return { all: async () => ({ results: rows }) };
          },
        };
      },
    },
  };
  const res = await call("/api/history?city=austin", env);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.length, 2);
  assert.ok(sqls.some((s) => s.includes("ORDER BY scan_time ASC") && !s.includes("LIMIT")));
  assert.ok(sqls.some((s) => s.includes("ORDER BY scan_time DESC LIMIT ?")));
  assert.ok(binds.some((a) => a[1] === 500));
});
