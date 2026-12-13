import { test } from "node:test";
import assert from "node:assert/strict";
import { zipSync, strToU8 } from "fflate";
import {
  buildScheduleFromZip,
  applyDerivedDelays,
  getStaticSchedule,
  serviceDayStartEpoch,
  serviceDateInTz,
} from "../src/static_schedule.js";

function makeZip() {
  return zipSync({
    "agency.txt": strToU8(
      "agency_id,agency_name,agency_url,agency_timezone\nA,Test,http://x,America/New_York\n",
    ),
    "stop_times.txt": strToU8(
      [
        "trip_id,arrival_time,departure_time,stop_id,stop_sequence",
        "T1,08:00:00,08:00:00,S1,1",
        "T1,08:10:00,08:10:00,S2,2",
        "T2,25:10:00,25:10:00,S9,1", // after-midnight trip (25:10 = 01:10 next day)
        "OTHER,09:00:00,09:00:00,S1,1",
      ].join("\n") + "\n",
    ),
  });
}

test("buildScheduleFromZip keeps only wanted trips and reads timezone", () => {
  const { tz, trips } = buildScheduleFromZip(makeZip(), new Set(["T1", "T2"]));
  assert.equal(tz, "America/New_York");
  assert.equal(trips.size, 2);
  assert.equal(trips.get("T1").bySeq.get(2), 29400);
  assert.equal(trips.get("T1").byStop.get("S1"), 28800);
});

test("static trip ids join RT ids by suffix after first underscore (NYCT)", () => {
  const zip = zipSync({
    "agency.txt": strToU8("agency_id,agency_name,agency_url,agency_timezone\nA,Test,http://x,America/New_York\n"),
    "stop_times.txt": strToU8(
      "trip_id,arrival_time,departure_time,stop_id,stop_sequence\n" +
      "ASP26GEN-1038-Sunday-00_000600_1..S03R,00:06:00,00:06:00,101S,1\n",
    ),
  });
  const { trips } = buildScheduleFromZip(zip, new Set(["000600_1..S03R"]));
  assert.equal(trips.size, 1);
  assert.equal(trips.get("000600_1..S03R").bySeq.get(1), 360);
});

test("derived delay: median of RT time minus scheduled, service-date anchored", () => {
  const { tz, trips: sched } = buildScheduleFromZip(makeZip(), new Set(["T1", "T2"]));
  const schedule = { tz, trips: sched };
  const epoch0 = serviceDayStartEpoch(tz, "20261022");
  // 2026-10-22 is EDT (UTC-4): local midnight = 04:00Z.
  assert.equal(epoch0, Date.UTC(2026, 9, 22, 4, 0, 0) / 1000);
  const trips = [
    {
      trip_id: "T1", start_date: "20261022", delay_seconds: null,
      rt_times: [
        { seq: 1, stop_id: "S1", time: epoch0 + 28800 + 300 }, // +5m
        { seq: 2, stop_id: "S2", time: epoch0 + 29400 + 60 }, // +1m -> median +3m
      ],
    },
    {
      trip_id: "T2", start_date: "20261022", delay_seconds: null,
      rt_times: [{ seq: 1, stop_id: "S9", time: epoch0 + 90600 - 120 }], // 2m early, >24h schedule
    },
    {
      trip_id: "T1", start_date: "20261022", delay_seconds: 42, // feed delay wins
      rt_times: [{ seq: 1, stop_id: "S1", time: epoch0 + 28800 + 9999 }],
    },
  ];
  applyDerivedDelays(trips, schedule, null);
  assert.equal(trips[0].delay_seconds, 180);
  assert.equal(trips[0].delay_derived, true);
  assert.equal(trips[1].delay_seconds, -120);
  assert.equal(trips[2].delay_seconds, 42);
});

test("empty departure_time falls back to arrival_time", () => {
  const zip = zipSync({
    "agency.txt": strToU8("agency_id,agency_name,agency_url,agency_timezone\nA,Test,http://x,America/New_York\n"),
    "stop_times.txt": strToU8(
      "trip_id,arrival_time,departure_time,stop_id,stop_sequence\n" +
      "T1,08:00:00,,S1,1\n",
    ),
  });
  const { trips } = buildScheduleFromZip(zip, new Set(["T1"]));
  assert.equal(trips.get("T1").bySeq.get(1), 28800);
});

test("service day start uses the offset at local midnight on DST days", () => {
  // 2026-04-05 is the Sydney fall-back day: local midnight is still
  // AEDT (UTC+11), so midnight is 2026-04-04T13:00Z, not 14:00Z.
  assert.equal(
    serviceDayStartEpoch("Australia/Sydney", "20260405"),
    Date.UTC(2026, 3, 4, 13, 0, 0) / 1000,
  );
  // 2026-11-01 is the US fall-back day: local midnight is EDT (UTC-4).
  assert.equal(
    serviceDayStartEpoch("America/New_York", "20261101"),
    Date.UTC(2026, 10, 1, 4, 0, 0) / 1000,
  );
});

test("derived delay joins by stop_id when sequence misses, ignores absurd values", () => {
  const { tz, trips: sched } = buildScheduleFromZip(makeZip(), new Set(["T1"]));
  const epoch0 = serviceDayStartEpoch(tz, "20261022");
  const trips = [{
    trip_id: "T1", start_date: "20261022", delay_seconds: null,
    rt_times: [
      { seq: 99, stop_id: "S2", time: epoch0 + 29400 + 600 },
      { seq: 1, stop_id: "S1", time: epoch0 + 28800 + 99999 }, // >6h off: discarded
    ],
  }];
  applyDerivedDelays(trips, { tz, trips: sched }, null);
  assert.equal(trips[0].delay_seconds, 600);
});

test("serviceDateInTz resolves the local calendar date at day edges", () => {
  assert.equal(serviceDateInTz("America/New_York", Date.UTC(2026, 9, 22, 4, 0, 0) / 1000), "20261022");
  assert.equal(serviceDateInTz("America/New_York", Date.UTC(2026, 9, 22, 3, 0, 0) / 1000), "20261021");
  assert.equal(serviceDateInTz("Australia/Sydney", Date.UTC(2026, 3, 4, 13, 0, 0) / 1000), "20260405");
});

test("derived delay falls back to the feed timestamp service date", () => {
  const { tz, trips: sched } = buildScheduleFromZip(makeZip(), new Set(["T1"]));
  const epoch0 = serviceDayStartEpoch(tz, "20261022");
  const trips = [{
    trip_id: "T1", start_date: null, delay_seconds: null,
    rt_times: [{ seq: 1, stop_id: "S1", time: epoch0 + 28800 + 120 }],
  }];
  applyDerivedDelays(trips, { tz, trips: sched }, epoch0 + 28800);
  assert.equal(trips[0].delay_seconds, 120);
});

test("getStaticSchedule serves a fresh cache without fetching", async () => {
  const cached = JSON.stringify({
    tz: "America/New_York",
    built_at: new Date().toISOString(),
    trips: { T1: [[[1, 28800]], [["S1", 28800]]] },
  });
  const env = {
    SNAPSHOT_BUCKET: {
      get: async () => ({ text: async () => cached }),
      put: async () => {},
    },
  };
  const fetchImpl = async () => { throw new Error("must not fetch"); };
  const sched = await getStaticSchedule(env, "x", "https://example.test/gtfs.zip", new Set(["T1"]), fetchImpl);
  assert.equal(sched.trips.get("T1").bySeq.get(1), 28800);
});

test("getStaticSchedule rebuilds a cache older than two days", async () => {
  const stale = JSON.stringify({
    tz: "America/New_York",
    built_at: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
    trips: { T1: [[[1, 28800]], [["S1", 28800]]] },
  });
  const puts = [];
  const env = {
    SNAPSHOT_BUCKET: {
      get: async () => ({ text: async () => stale }),
      put: async (key) => { puts.push(key); },
    },
  };
  const zip = makeZip();
  const fetchImpl = async () => ({
    ok: true,
    arrayBuffer: async () => zip.buffer.slice(zip.byteOffset, zip.byteOffset + zip.byteLength),
  });
  const sched = await getStaticSchedule(env, "x", "https://example.test/gtfs.zip", new Set(["T1"]), fetchImpl);
  assert.equal(sched.trips.get("T1").bySeq.get(2), 29400);
  assert.equal(puts.length, 1);
});

test("quoted CSV fields keep commas and quotes intact", () => {
  const zip = zipSync({
    "agency.txt": strToU8('agency_id,agency_name,agency_url,agency_timezone\nA,"Test, Inc",http://x,"America/New_York"\n'),
    "stop_times.txt": strToU8(
      "trip_id,arrival_time,departure_time,stop_id,stop_sequence\n" +
      '"T,1",08:00:00,08:00:00,S1,1\n',
    ),
  });
  const { tz, trips } = buildScheduleFromZip(zip, new Set(["T,1"]));
  assert.equal(tz, "America/New_York");
  assert.equal(trips.get("T,1").bySeq.get(1), 28800);
});

test("schedule builder rejects missing files and missing time columns", () => {
  const noStopTimes = zipSync({
    "agency.txt": strToU8("agency_id,agency_timezone\nA,America/New_York\n"),
  });
  assert.throws(
    () => buildScheduleFromZip(noStopTimes, new Set(["T1"])),
    /no stop_times\.txt/,
  );
  const noTimeCols = zipSync({
    "agency.txt": strToU8("agency_id,agency_timezone\nA,America/New_York\n"),
    "stop_times.txt": strToU8("trip_id,stop_id,stop_sequence\nT1,S1,1\n"),
  });
  assert.throws(
    () => buildScheduleFromZip(noTimeCols, new Set(["T1"])),
    /missing required columns/,
  );
});
