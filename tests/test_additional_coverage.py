"""Additional coverage for analyzer boundaries, fetcher edges, reporter, and CLI."""

import json

import pytest
from google.transit import gtfs_realtime_pb2

from src import config
from src.analyzer import ReliabilityAnalyzer
from src.cli import main
from src.fetcher import FeedFetcher
from src.models import ReliabilitySnapshot, RouteReliability, TripSnapshot, VehicleSnapshot
from src.reporter import ReportGenerator


def tracked_trip(trip_id, route_id="9", delay=0, vehicle_id=None, **kw):
    vid = vehicle_id or f"V-{trip_id}"
    trip = TripSnapshot(
        trip_id=trip_id, route_id=route_id, vehicle_id=vid,
        has_vehicle_assigned=True, delay_seconds=delay, **kw,
    )
    return trip, VehicleSnapshot(vehicle_id=vid, trip_id=trip_id, route_id=route_id)


def test_delay_category_boundaries():
    analyzer = ReliabilityAnalyzer()
    delays = [-61, -60, 300, 301, 900, 901]
    pairs = [tracked_trip(f"T{i}", delay=d) for i, d in enumerate(delays)]
    snapshot = analyzer.analyze([v for _, v in pairs], [t for t, _ in pairs])
    dist = snapshot.delay_distribution
    assert dist.early == 1
    assert dist.on_time == 2
    assert dist.minor_delay == 2
    assert dist.severe_delay == 1
    assert snapshot.overall_on_time_pct == pytest.approx(33.33)


def test_tracking_partition_covers_all_trips():
    analyzer = ReliabilityAnalyzer()
    t1, v1 = tracked_trip("T1", delay=10)
    t2, v2 = tracked_trip("T2", delay=20)
    ghost = TripSnapshot(trip_id="G1", route_id="9")
    canceled = TripSnapshot(trip_id="C1", route_id="9", is_canceled=True)
    snapshot = analyzer.analyze([v1, v2], [t1, t2, ghost, canceled])
    assert snapshot.total_scheduled_trips == 4
    assert snapshot.total_ghost_trips == 1
    assert snapshot.delay_distribution.canceled == 1
    # Rate base excludes the canceled trip: 3 eligible, 1 ghost.
    assert snapshot.ghost_bus_rate_pct == pytest.approx(33.33)
    assert snapshot.vehicle_tracking_rate_pct == pytest.approx(66.67)


def test_worst_routes_excludes_single_trip_routes():
    analyzer = ReliabilityAnalyzer()
    solo_ghost = TripSnapshot(trip_id="S1", route_id="solo")
    pairs = [tracked_trip(f"B{i}", route_id="busy", delay=10) for i in range(2)]
    busy_ghost = TripSnapshot(trip_id="B9", route_id="busy")
    trips = [solo_ghost, busy_ghost] + [t for t, _ in pairs]
    snapshot = analyzer.analyze([v for _, v in pairs], trips)
    assert [r.route_id for r in snapshot.worst_routes_by_ghost] == ["busy"]


def test_sample_ghosts_capped_at_15():
    analyzer = ReliabilityAnalyzer()
    trips = [TripSnapshot(trip_id=f"G{i}", route_id="9", delay_seconds=0) for i in range(20)]
    snapshot = analyzer.analyze([], trips)
    assert snapshot.total_ghost_trips == 20
    assert len(snapshot.sample_ghost_trips) == 15


def test_headway_ignores_canceled_and_duplicate_starts():
    analyzer = ReliabilityAnalyzer()
    pairs = [
        tracked_trip("T1", delay=0, start_time="08:00:00"),
        tracked_trip("T2", delay=10, start_time="08:00:00"),
        tracked_trip("T3", delay=20, start_time="08:30:00"),
    ]
    canceled = TripSnapshot(
        trip_id="C1", route_id="9", is_canceled=True, start_time="08:15:00",
    )
    trips = [t for t, _ in pairs] + [canceled]
    snapshot = analyzer.analyze([v for _, v in pairs], trips)
    assert len(snapshot.headway_metrics) == 1
    assert snapshot.headway_metrics[0].scheduled_headway_min == 30.0


def test_headway_no_positive_gaps_yields_no_metric():
    analyzer = ReliabilityAnalyzer()
    pairs = [
        tracked_trip("T1", delay=0, start_time="08:00:00"),
        tracked_trip("T2", delay=10, start_time="08:00:00"),
    ]
    snapshot = analyzer.analyze([v for _, v in pairs], [t for t, _ in pairs])
    assert snapshot.headway_metrics == []


def build_trip_feed(mutate):
    feed = gtfs_realtime_pb2.FeedMessage()
    feed.header.gtfs_realtime_version = "2.0"
    entity = feed.entity.add()
    entity.id = "ent-1"
    mutate(entity.trip_update)
    return feed.SerializeToString()


def test_parse_trip_updates_arrival_delay_and_vehicle():
    def fill(tu):
        tu.trip.trip_id = "T1"
        tu.trip.route_id = "9"
        tu.vehicle.id = "bus-7"
        stu = tu.stop_time_update.add()
        stu.arrival.delay = 120
        bare = tu.stop_time_update.add()
        bare.stop_sequence = 2

    trips, _ = FeedFetcher().parse_trip_updates(build_trip_feed(fill))
    assert len(trips) == 1
    assert trips[0].delay_seconds == 120
    assert trips[0].vehicle_id == "bus-7"
    assert trips[0].has_vehicle_assigned is True
    assert trips[0].stop_updates_count == 2


def test_parse_trip_updates_skips_missing_trip_id():
    def fill(tu):
        tu.trip.route_id = "9"

    trips, _ = FeedFetcher().parse_trip_updates(build_trip_feed(fill))
    assert trips == []


def test_parse_vehicle_position_speed_timestamp_direction():
    feed = gtfs_realtime_pb2.FeedMessage()
    feed.header.gtfs_realtime_version = "2.0"
    entity = feed.entity.add()
    entity.id = "ent-1"
    entity.vehicle.vehicle.id = "bus-1"
    entity.vehicle.trip.trip_id = "T1"
    entity.vehicle.trip.route_id = "9"
    entity.vehicle.trip.direction_id = 1
    entity.vehicle.position.latitude = 44.9
    entity.vehicle.position.longitude = -93.1
    entity.vehicle.position.speed = 8.5
    entity.vehicle.timestamp = 1789345000
    vehicles, _ = FeedFetcher().parse_vehicle_positions(feed.SerializeToString())
    assert len(vehicles) == 1
    assert vehicles[0].speed == pytest.approx(8.5)
    assert vehicles[0].timestamp == 1789345000
    assert vehicles[0].direction_id == 1


def test_status_badge_boundaries(sample_snapshot):
    gen = ReportGenerator()
    cases = [(4.9, "HEALTHY"), (5.0, "ELEVATED GHOSTS"), (15.0, "CRITICAL GHOSTING")]
    for rate, label in cases:
        snap = sample_snapshot.model_copy(update={"ghost_bus_rate_pct": rate})
        assert label in gen.generate_markdown(snap)


def test_markdown_single_history_row_has_no_trend_section(sample_snapshot):
    history = [{
        "scan_time": "2026-09-14T00:00:00Z", "ghost_bus_rate_pct": 30.0,
        "overall_on_time_pct": 66.67, "total_scheduled_trips": 10,
        "total_tracked_vehicles": 6, "total_ghost_trips": 3, "mean_delay_sec": 120.0,
    }]
    md = ReportGenerator().generate_markdown(sample_snapshot, history)
    assert "Recent Reliability Trend" not in md


def test_markdown_worst_route_null_avg_shows_na(sample_snapshot):
    route = RouteReliability(
        route_id="7", total_trips=4, tracked_vehicles=0, ghost_trips=4,
        ghost_rate_pct=100.0, on_time_pct=0.0, avg_delay_sec=None, max_delay_sec=None,
    )
    snap = sample_snapshot.model_copy(update={"worst_routes_by_ghost": [route]})
    md = ReportGenerator().generate_markdown(snap)
    assert "N/A" in md


def test_console_summary_without_worst_routes_and_sample_label(sample_snapshot):
    snap = sample_snapshot.model_copy(update={"worst_routes_by_ghost": [], "source": "sample"})
    summary = ReportGenerator().generate_console_summary(snap)
    assert "Top Worst Routes" not in summary
    assert "SAMPLE (offline bundle)" in summary


def test_latest_json_round_trip(tmp_path, sample_snapshot):
    gen = ReportGenerator(latest_path=tmp_path / "latest.json")
    path = gen.save_latest_json(sample_snapshot)
    loaded = ReliabilitySnapshot(**json.loads(path.read_text(encoding="utf-8")))
    assert loaded.ghost_bus_rate_pct == sample_snapshot.ghost_bus_rate_pct
    assert loaded.delay_distribution == sample_snapshot.delay_distribution
    assert gen.generate_markdown(loaded) == gen.generate_markdown(sample_snapshot)


def test_scan_sample_twice_appends_history(tmp_path):
    latest = tmp_path / "latest.json"
    history = tmp_path / "history.json"
    report = tmp_path / "RELIABILITY.md"
    for _ in range(2):
        code = main([
            "scan", "--sample", "--save", "--quiet",
            "--latest-file", str(latest), "--history-file", str(history),
            "--report-file", str(report),
        ])
        assert code == 0
    assert len(json.loads(history.read_text(encoding="utf-8"))) == 2
    assert report.is_file()


def test_summary_prints_sample_label(tmp_path, capsys, sample_snapshot):
    target = tmp_path / "snap.json"
    data = json.loads(sample_snapshot.model_dump_json())
    data["source"] = "sample"
    target.write_text(json.dumps(data), encoding="utf-8")
    assert main(["summary", "--input", str(target)]) == 0
    assert "SAMPLE" in capsys.readouterr().out


def test_every_preset_has_required_fields():
    for key, preset in config.AGENCY_PRESETS.items():
        for field in ("id", "name", "agency", "city", "region", "state", "country", "vp_url", "tu_url"):
            assert preset.get(field), f"{key} missing {field}"
        assert preset["id"] == key
        assert preset["vp_url"].startswith("http")
        assert preset["tu_url"].startswith("http")


def test_get_preset_unknown_and_dc_key_env(monkeypatch):
    assert config.get_preset("atlantis") is None
    dc = config.get_preset("dc")
    monkeypatch.delenv("WMATA_API_KEY", raising=False)
    assert config.resolve_api_key(dc) is None
    monkeypatch.setenv("WMATA_API_KEY", "wmata-123")
    assert config.resolve_api_key(dc) == "wmata-123"


def test_snapshot_list_defaults_not_shared():
    first = ReliabilitySnapshot(scan_time="t1", agency="A")
    second = ReliabilitySnapshot(scan_time="t2", agency="A")
    first.route_metrics.append(RouteReliability(route_id="1"))
    assert second.route_metrics == []
    assert second.delay_distribution.ghost == 0


class FakeResponse:
    def __init__(self, payload):
        self._payload = payload

    def raise_for_status(self):
        pass

    def json(self):
        return self._payload


class FakeSession:
    def __init__(self, payload):
        self.headers = {}
        self._payload = payload
        self.calls = []

    def get(self, url, timeout=None):
        self.calls.append(url)
        return FakeResponse(self._payload)


def test_fetcher_nextrip_departures_non_dict_passthrough():
    fetcher = FeedFetcher(session=FakeSession(["a", "b"]))
    assert fetcher.fetch_nextrip_departures("17941") == ["a", "b"]
    assert fetcher.session.headers["User-Agent"].startswith("GhostBusTracker")


def test_fetcher_http_error_propagates():
    import requests

    class BoomResponse:
        def raise_for_status(self):
            raise requests.HTTPError("500 Server Error")

    class BoomSession:
        def __init__(self):
            self.headers = {}

        def get(self, url, timeout=None):
            return BoomResponse()

    fetcher = FeedFetcher(session=BoomSession())
    with pytest.raises(requests.HTTPError):
        fetcher.fetch_vehicle_positions("https://example.test/feed.pb")


def test_scan_all_passes_api_key_to_run_scan(monkeypatch):
    seen = {}

    def fake_run_scan(args):
        seen["api_key"] = args.api_key
        seen["preset"] = args.preset
        return 0

    monkeypatch.setattr("src.cli.run_scan", fake_run_scan)
    assert main(["scan-all", "--presets", "chicago", "--api-key", "shared-1"]) == 0
    assert seen == {"api_key": "shared-1", "preset": "chicago"}


def test_reporter_write_creates_parent_dirs(tmp_path, sample_snapshot):
    target = tmp_path / "deep" / "nested" / "REL.md"
    gen = ReportGenerator(report_path=target)
    assert gen.write_markdown_report(sample_snapshot) == target
    assert target.is_file()


def test_all_preset_aliases_resolve():
    for alias, target in config.PRESET_ALIASES.items():
        preset = config.get_preset(alias)
        assert preset is not None, alias
        assert preset["id"] == target


def test_vehicle_snapshot_defaults_are_none():
    vehicle = VehicleSnapshot(vehicle_id="V1")
    assert vehicle.trip_id is None
    assert vehicle.latitude is None
    assert vehicle.longitude is None
    assert vehicle.timestamp is None


def test_future_and_past_trips_are_not_ghosts():
    ts = 1792695208
    analyzer = ReliabilityAnalyzer()

    def windowed(trip_id, first, last, vehicle_id=None):
        return TripSnapshot(
            trip_id=trip_id, route_id="9", vehicle_id=vehicle_id,
            has_vehicle_assigned=vehicle_id is not None,
            first_stop_time=first, last_stop_time=last,
        )

    trips = [
        windowed("NOW-OK", ts - 600, ts + 600, vehicle_id="V1"),
        windowed("NOW-GHOST", ts - 600, ts + 600),
        windowed("FUTURE", ts + 86400, ts + 87000),
        windowed("PAST", ts - 90000, ts - 80000),
        TripSnapshot(trip_id="NOTIME-GHOST", route_id="9"),
    ]
    vehicles = [VehicleSnapshot(vehicle_id="V1", trip_id="NOW-OK", route_id="9")]
    snapshot = analyzer.analyze(vehicles, trips, feed_timestamp=ts)
    ghosts = {t["trip_id"] for t in snapshot.sample_ghost_trips}
    assert ghosts == {"NOW-GHOST", "NOTIME-GHOST"}
    # Eligible base: NOW-OK, NOW-GHOST, NOTIME-GHOST.
    assert snapshot.ghost_bus_rate_pct == pytest.approx(66.67)
    assert snapshot.vehicle_tracking_rate_pct == pytest.approx(33.33)


def test_bare_majority_future_trips_excluded_from_ghosts():
    ts = 1792695208
    analyzer = ReliabilityAnalyzer()

    def timed(trip_id, vehicle_id):
        return TripSnapshot(
            trip_id=trip_id, route_id="9", vehicle_id=vehicle_id,
            has_vehicle_assigned=True, first_stop_time=ts - 600, last_stop_time=ts + 600,
        )

    trips = [timed("A1", "V1"), timed("A2", "V2")]
    trips += [
        TripSnapshot(trip_id=f"F{i}", route_id="9", stop_updates_count=3)
        for i in range(6)
    ]
    vehicles = [
        VehicleSnapshot(vehicle_id="V1", trip_id="A1", route_id="9"),
        VehicleSnapshot(vehicle_id="V2", trip_id=None, route_id="9"),
    ]
    snapshot = analyzer.analyze(vehicles, trips, feed_timestamp=ts)
    assert snapshot.total_scheduled_trips == 8
    assert snapshot.total_ghost_trips == 0
    assert snapshot.ghost_bus_rate_pct == 0.0
    assert snapshot.vehicle_tracking_rate_pct == 100.0


def test_parse_trip_updates_collects_stop_time_bounds():
    def fill(tu):
        tu.trip.trip_id = "T1"
        tu.trip.route_id = "9"
        first = tu.stop_time_update.add()
        first.departure.time = 1000
        second = tu.stop_time_update.add()
        second.arrival.time = 2000
        second.departure.delay = 30

    trips, _ = FeedFetcher().parse_trip_updates(build_trip_feed(fill))
    assert trips[0].first_stop_time == 1000
    assert trips[0].last_stop_time == 2000


def test_reporter_shows_no_data_for_null_rates(sample_snapshot):
    snap = sample_snapshot.model_copy(update={
        "ghost_bus_rate_pct": None,
        "vehicle_tracking_rate_pct": None,
        "overall_on_time_pct": None,
    })
    md = ReportGenerator().generate_markdown(snap)
    assert "NO DATA" in md
    assert "`N/A`" in md
