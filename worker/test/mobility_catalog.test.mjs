import { test } from "node:test";
import assert from "node:assert/strict";
import { GLOBAL_TRANSIT_CATALOG, searchGlobalCatalog } from "../src/mobility_catalog.js";

test("catalog search matches provider, location, country, and feed name", () => {
  assert.ok(searchGlobalCatalog("broward").some((f) => f.provider.includes("Broward")));
  assert.ok(searchGlobalCatalog("france").every((f) => /france/i.test(
    `${f.country} ${f.location} ${f.provider} ${f.feed_name}`,
  )));
  assert.ok(searchGlobalCatalog("france").length > 0);
  assert.equal(searchGlobalCatalog("zzzz-no-match").length, 0);
});

test("catalog search defaults to the head of the catalog at the limit", () => {
  assert.equal(searchGlobalCatalog("", 3).length, 3);
  assert.equal(searchGlobalCatalog("   ", 2).length, 2);
  assert.equal(searchGlobalCatalog("").length, GLOBAL_TRANSIT_CATALOG.length < 20
    ? GLOBAL_TRANSIT_CATALOG.length
    : 20);
});
