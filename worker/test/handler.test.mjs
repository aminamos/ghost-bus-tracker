import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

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
  assert.equal(body.supported_markets.length, 43);
  assert.equal(body.storage.r2, false);
  assert.equal(body.storage.d1, false);
});

test("markets lists every preset and alias", async () => {
  const res = await call("/api/markets");
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.markets.length, 43);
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
