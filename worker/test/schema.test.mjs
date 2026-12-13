import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const schema = readFileSync(new URL("../schema.sql", import.meta.url), "utf8");

test("rate columns accept null for empty-denominator scans", () => {
  assert.ok(!schema.includes("ghost_bus_rate_pct REAL NOT NULL"));
  assert.ok(!schema.includes("overall_on_time_pct REAL NOT NULL"));
  assert.match(schema, /ghost_bus_rate_pct REAL,/);
  assert.match(schema, /overall_on_time_pct REAL,/);
  assert.match(schema, /mean_delay_sec REAL,/);
});
