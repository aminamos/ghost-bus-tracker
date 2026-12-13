import { test } from "node:test";
import assert from "node:assert/strict";
import gtfsBindings from "gtfs-realtime-bindings";
import {
  parseVehiclePositions,
  parseTripUpdates,
  identifyGhostTrips,
  analyzeReliability,
  calculateHeadwayMetrics,
  scanMarket,
  getScanPreset,
  persistSnapshot,
  snapshotR2Keys,
  pyRound,
} from "../src/scan.js";

const FeedMessage = gtfsBindings.transit_realtime.FeedMessage;

function encodeFeed(entity) {
  return FeedMessage.encode(
    FeedMessage.create({
      header: { gtfsRealtimeVersion: "2.0", incrementality: 0, timestamp: 1792695208 },
      entity,
    }),
  ).finish();
}

test("descriptor-less vehicle with a trip is kept (NYCT subway shape)", () => {
  const bytes = encodeFeed([
    {
      id: "000002",
      vehicle: {
        trip: { tripId: "083650_5..S", routeId: "5" },
        currentStopSequence: 17,
        timestamp: 1792695208,
      },
    },
    // No descriptor and no trip: still skipped, no identity to correlate.
    { id: "000003", vehicle: { currentStopSequence: 3 } },
  ]);
  const { vehicles } = parseVehiclePositions(bytes);
  assert.equal(vehicles.length, 1);
  assert.equal(vehicles[0].vehicle_id, "000002");
  assert.equal(vehicles[0].trip_id, "083650_5..S");
  assert.equal(vehicles[0].latitude, null);
});

test("descriptor-less vehicles clear ghost status by trip id", () => {
  const vp = encodeFeed([
    { id: "000002", vehicle: { trip: { tripId: "T1", routeId: "5" } } },
  ]);
  const tu = encodeFeed([
    { id: "a", tripUpdate: { trip: { tripId: "T1", routeId: "5" }, stopTimeUpdate: [] } },
    { id: "b", tripUpdate: { trip: { tripId: "T2", routeId: "5" }, stopTimeUpdate: [{ stopSequence: 1, departure: { delay: 0 } }] } },
  ]);
  const { vehicles } = parseVehiclePositions(vp);
  const { trips } = parseTripUpdates(tu);
  const result = identifyGhostTrips(trips, vehicles);
  assert.equal(result.find((t) => t.trip_id === "T1").is_ghost, false);
  assert.equal(result.find((t) => t.trip_id === "T2").is_ghost, true);
});

test("scan pyRound matches Python round on binary edge cases", () => {
  assert.equal(pyRound(2.675, 2), 2.67);
  assert.equal(pyRound(11.35, 1), 11.3);
  assert.equal(pyRound(-2.675, 2), -2.67);
  assert.equal(pyRound(0.125, 2), 0.12);
});

test("DELETED schedule relationship lands in the canceled bucket", () => {
  const tu = encodeFeed([
    { id: "a", tripUpdate: { trip: { tripId: "T1", routeId: "5", scheduleRelationship: 7 }, stopTimeUpdate: [] } },
  ]);
  const { trips } = parseTripUpdates(tu);
  assert.equal(trips[0].schedule_relationship, "DELETED");
  assert.equal(trips[0].is_canceled, true);
});

test("analyzeReliability counts unique vehicles and nulls empty delay stats", () => {
  const vehicles = [
    { vehicle_id: "V1", trip_id: "T1", route_id: "9" },
    { vehicle_id: "V1", trip_id: "T1", route_id: "9" },
  ];
  const trips = [{
    trip_id: "T1", route_id: "9", direction_id: null, start_time: null, start_date: null,
    schedule_relationship: "SCHEDULED", vehicle_id: "V1", delay_seconds: null,
    stop_updates_count: 0, is_canceled: false, has_vehicle_assigned: true,
    is_ghost: false, ghost_reason: null,
  }];
  const labels = { agency: "A", city: "C", transitSystem: "S", region: "R", state: "ST", country: "USA" };
  const snapshot = analyzeReliability(vehicles, trips, labels);
  assert.equal(snapshot.total_tracked_vehicles, 1);
  assert.equal(snapshot.mean_delay_sec, null);
  assert.equal(snapshot.median_delay_sec, null);
  assert.equal(snapshot.route_metrics[0].avg_delay_sec, null);
});

test("trip updates without delay fields keep absolute times for derivation", () => {
  const tu = encodeFeed([
    {
      id: "a",
      tripUpdate: {
        trip: { tripId: "T1", routeId: "5" },
        stopTimeUpdate: [{ stopSequence: 2, stopId: "S9", departure: { time: 1792698800 } }],
      },
    },
  ]);
  const { trips } = parseTripUpdates(tu);
  assert.equal(trips[0].delay_seconds, null);
  assert.deepEqual(trips[0].rt_times, [{ seq: 2, stop_id: "S9", time: 1792698800 }]);
});

test("representative delay is the median stop delay, half even", () => {
  const stop = (delay) => ({ stopSequence: 1, departure: { delay } });
  const tu = encodeFeed([
    { id: "a", tripUpdate: { trip: { tripId: "T1", routeId: "5" }, stopTimeUpdate: [stop(10), stop(30), stop(20)] } },
    { id: "b", tripUpdate: { trip: { tripId: "T2", routeId: "5" }, stopTimeUpdate: [stop(0), stop(1)] } },
  ]);
  const { trips } = parseTripUpdates(tu);
  assert.equal(trips.find((t) => t.trip_id === "T1").delay_seconds, 20);
  assert.equal(trips.find((t) => t.trip_id === "T2").delay_seconds, 0);
});

test("assigned bus on another scheduled trip clears ghost status", () => {
  const trips = [
    { trip_id: "T", route_id: "5", vehicle_id: "V", has_vehicle_assigned: true, is_canceled: false },
    { trip_id: "OTHER", route_id: "5", vehicle_id: null, has_vehicle_assigned: false, is_canceled: false },
  ];
  const vehicles = [{ vehicle_id: "V", trip_id: "OTHER", route_id: "5" }];
  const result = identifyGhostTrips(trips, vehicles);
  assert.equal(result.find((t) => t.trip_id === "T").is_ghost, false);
});

test("headway metrics skip canceled trips and duplicate starts", () => {
  const base = { route_id: "1", direction_id: null, is_ghost: false };
  const trips = [
    { ...base, trip_id: "A", delay_seconds: 0, start_time: "08:00:00", is_canceled: false },
    { ...base, trip_id: "B", delay_seconds: 10, start_time: "08:00:00", is_canceled: false },
    { ...base, trip_id: "C", delay_seconds: 20, start_time: "08:30:00", is_canceled: false },
    { ...base, trip_id: "D", delay_seconds: null, start_time: "08:15:00", is_canceled: true },
  ];
  const metrics = calculateHeadwayMetrics(trips);
  assert.equal(metrics.length, 1);
  assert.equal(metrics[0].scheduled_headway_min, 30.0);
});

test("scanMarket skips a keyed preset without a key and never fetches", async () => {
  const result = await scanMarket(getScanPreset("chicago"), {});
  assert.equal(result.status, "skipped");
  assert.match(result.error, /CTA_API_KEY/);
});

test("scanMarket scans twin-cities from stubbed feeds and persists both stores", async () => {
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
  const original = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const bytes = String(url).includes("tripupdates") ? tu : vp;
    return new Response(bytes, { status: 200 });
  };
  try {
    const result = await scanMarket(getScanPreset("twin-cities"), {});
    assert.equal(result.status, "ok");
    assert.equal(result.snapshot.total_scheduled_trips, 1);
    assert.equal(result.snapshot.total_ghost_trips, 0);
    assert.equal(result.snapshot.delay_distribution.on_time, 1);
  } finally {
    globalThis.fetch = original;
  }
});

test("persistSnapshot writes R2 keys and one D1 row", async () => {
  const puts = [];
  const runs = [];
  const env = {
    SNAPSHOT_BUCKET: { put: async (key) => { puts.push(key); } },
    HISTORY_DB: {
      prepare: () => ({ bind: (...args) => ({ run: async () => { runs.push(args); } }) }),
    },
  };
  const snapshot = {
    scan_time: "2026-01-01T00:00:00+00:00", ghost_bus_rate_pct: 1, overall_on_time_pct: 2,
    total_scheduled_trips: 3, total_tracked_vehicles: 4, total_ghost_trips: 5,
    mean_delay_sec: null, agency: "A", city: "C", transit_system: "S", source: "live",
  };
  const stored = await persistSnapshot(env, "austin", snapshot);
  assert.deepEqual(stored, { r2: true, d1: true });
  assert.equal(puts.length, 2);
  assert.ok(puts.some((k) => k.endsWith("/latest.json")));
  assert.equal(runs.length, 1);
  assert.equal(runs[0][0], "austin");
  assert.equal(runs[0][1], snapshot.scan_time);
  assert.deepEqual(snapshotR2Keys("austin", snapshot.scan_time), {
    versioned: "snapshots/austin/2026-01-01T00-00-00+00-00.json",
    latest: "snapshots/austin/latest.json",
  });
});

test("vehicle positions carry speed, bearing, timestamp, and direction", () => {
  const bytes = encodeFeed([{
    id: "e1",
    vehicle: {
      vehicle: { id: "V1" },
      trip: { tripId: "T1", routeId: "9", directionId: 1 },
      position: { latitude: 44.9, longitude: -93.1, bearing: 90, speed: 8.5 },
      timestamp: 1792695208,
    },
  }]);
  const { vehicles } = parseVehiclePositions(bytes);
  assert.equal(vehicles.length, 1);
  assert.equal(vehicles[0].speed, 8.5);
  assert.equal(vehicles[0].bearing, 90);
  assert.equal(vehicles[0].timestamp, 1792695208);
  assert.equal(vehicles[0].direction_id, 1);
});

test("empty feeds produce null rates, never false zeros", () => {
  const labels = { agency: "A", city: "C", transitSystem: "S", region: "R", state: "ST", country: "USA" };
  const snapshot = analyzeReliability([], [], labels);
  assert.equal(snapshot.ghost_bus_rate_pct, null);
  assert.equal(snapshot.vehicle_tracking_rate_pct, null);
  assert.equal(snapshot.overall_on_time_pct, null);
});

test("future and past trips outside the feed window are not ghosts", () => {
  const ts = 1792695208;
  const mk = (id, first, last, vid = null) => ({
    trip_id: id, route_id: "9", direction_id: null, start_time: null, start_date: null,
    schedule_relationship: "SCHEDULED", vehicle_id: vid,
    delay_seconds: vid ? 10 : null, first_time: first, last_time: last,
    stop_updates_count: 1, is_canceled: false, has_vehicle_assigned: vid != null,
    is_ghost: false, ghost_reason: null,
  });
  const trips = [
    mk("NOW-OK", ts - 600, ts + 600, "V1"),
    mk("NOW-GHOST", ts - 600, ts + 600),
    mk("FUTURE", ts + 86400, ts + 87000),
    mk("PAST", ts - 90000, ts - 80000),
    mk("NOTIME-GHOST", null, null),
  ];
  const vehicles = [{ vehicle_id: "V1", trip_id: "NOW-OK", route_id: "9" }];
  const labels = { agency: "A", city: "C", transitSystem: "S", region: "R", state: "ST", country: "USA" };
  const snapshot = analyzeReliability(vehicles, trips, labels, { feedTimestamp: ts });
  assert.deepEqual(
    snapshot.sample_ghost_trips.map((t) => t.trip_id).sort(),
    ["NOTIME-GHOST", "NOW-GHOST"],
  );
  assert.equal(snapshot.ghost_bus_rate_pct, 66.67);
  assert.equal(snapshot.vehicle_tracking_rate_pct, 33.33);
});

test("bare majority trips count as future schedule entries, not ghosts", () => {
  const ts = 1792695208;
  const timed = (id, vid) => ({
    trip_id: id, route_id: "9", direction_id: null, start_time: null, start_date: null,
    schedule_relationship: "SCHEDULED", vehicle_id: vid, delay_seconds: null,
    first_time: ts - 600, last_time: ts + 600, stop_updates_count: 3,
    is_canceled: false, has_vehicle_assigned: true, is_ghost: false, ghost_reason: null,
  });
  const bare = (id) => ({
    trip_id: id, route_id: "9", direction_id: null, start_time: null, start_date: null,
    schedule_relationship: "SCHEDULED", vehicle_id: null, delay_seconds: null,
    first_time: null, last_time: null, stop_updates_count: 3,
    is_canceled: false, has_vehicle_assigned: false, is_ghost: false, ghost_reason: null,
  });
  const trips = [
    timed("A1", "V1"), timed("A2", "V2"),
    bare("F1"), bare("F2"), bare("F3"), bare("F4"), bare("F5"), bare("F6"),
  ];
  const vehicles = [
    { vehicle_id: "V1", trip_id: "A1", route_id: "9" },
    { vehicle_id: "V2", trip_id: null, route_id: "9" },
  ];
  const labels = { agency: "A", city: "C", transitSystem: "S", region: "R", state: "ST", country: "USA" };
  const snapshot = analyzeReliability(vehicles, trips, labels, { feedTimestamp: ts });
  assert.equal(snapshot.total_scheduled_trips, 8);
  assert.equal(snapshot.total_ghost_trips, 0);
  assert.equal(snapshot.ghost_bus_rate_pct, 0);
  assert.equal(snapshot.vehicle_tracking_rate_pct, 100);
});

test("trip updates collect first and last stop times", () => {
  const tu = encodeFeed([{
    id: "a",
    tripUpdate: {
      trip: { tripId: "T1", routeId: "5" },
      stopTimeUpdate: [
        { stopSequence: 1, departure: { time: 1000 } },
        { stopSequence: 2, arrival: { time: 2000 }, departure: { delay: 30 } },
      ],
    },
  }]);
  const { trips } = parseTripUpdates(tu);
  assert.equal(trips[0].first_time, 1000);
  assert.equal(trips[0].last_time, 2000);
});

test("delay categories respect the exact threshold boundaries", () => {
  const mk = (id, delay) => ({
    trip: {
      trip_id: id, route_id: "9", direction_id: null, start_time: null, start_date: null,
      schedule_relationship: "SCHEDULED", vehicle_id: id, delay_seconds: delay,
      stop_updates_count: 1, is_canceled: false, has_vehicle_assigned: true,
      is_ghost: false, ghost_reason: null,
    },
    vehicle: { vehicle_id: id, trip_id: id, route_id: "9" },
  });
  const pairs = [-61, -60, 300, 301, 900, 901].map((d, i) => mk(`T${i}`, d));
  const labels = { agency: "A", city: "C", transitSystem: "S", region: "R", state: "ST", country: "USA" };
  const snapshot = analyzeReliability(pairs.map((p) => p.vehicle), pairs.map((p) => p.trip), labels);
  assert.deepEqual(
    [
      snapshot.delay_distribution.early,
      snapshot.delay_distribution.on_time,
      snapshot.delay_distribution.minor_delay,
      snapshot.delay_distribution.severe_delay,
    ],
    [1, 2, 2, 1],
  );
});
