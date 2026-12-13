"""Regression tests for the audit fix batch (crash, metrics, CLI defaults)."""

import json

import pytest

from src import config
from src.analyzer import ReliabilityAnalyzer
from src.cli import build_parser, main
from src.fetcher import FeedFetcher
from src.models import TripSnapshot, VehicleSnapshot


def test_get_preset_normalizes_underscores():
    assert config.get_preset("twin_cities")["id"] == "twin-cities"
    assert config.get_preset("twin-cities")["id"] == "twin-cities"
    assert config.get_preset("new_york")["id"] == "nyc"
    assert config.get_preset("cta")["id"] == "chicago"


def test_fallback_sample_defaults_off():
    args = build_parser().parse_args(["scan"])
    assert args.fallback_sample is False


def test_live_and_sample_conflict():
    assert main(["scan", "--live", "--sample", "--quiet"]) == 1


def test_preset_chicago_missing_files_fails_cleanly():
    """Exercises the requires_key block (os.getenv) without network access."""
    code = main([
        "scan", "--preset", "chicago",
        "--vp-feed", "/nonexistent-vp-123.pb",
        "--tu-feed", "/nonexistent-tu-123.pb",
        "--quiet",
    ])
    assert code == 1


def test_ghost_pairing_busy_vehicle_is_ghost():
    analyzer = ReliabilityAnalyzer()
    trips = [TripSnapshot(trip_id="T", route_id="5", vehicle_id="V", has_vehicle_assigned=True)]
    vehicles = [VehicleSnapshot(vehicle_id="V", trip_id="OTHER", route_id="5")]
    annotated = analyzer.identify_ghost_trips(trips, vehicles)
    assert annotated[0].is_ghost is True


def test_ghost_pairing_substitute_bus_covers_trip():
    analyzer = ReliabilityAnalyzer()
    trips = [TripSnapshot(trip_id="T", route_id="5", vehicle_id="V1", has_vehicle_assigned=True)]
    vehicles = [VehicleSnapshot(vehicle_id="V2", trip_id="T", route_id="5")]
    annotated = analyzer.identify_ghost_trips(trips, vehicles)
    assert annotated[0].is_ghost is False


def test_headway_splits_directions():
    analyzer = ReliabilityAnalyzer()
    trips = [
        TripSnapshot(trip_id="A1", route_id="1", direction_id=0, delay_seconds=0, start_time="08:00:00"),
        TripSnapshot(trip_id="A2", route_id="1", direction_id=0, delay_seconds=0, start_time="08:30:00"),
        TripSnapshot(trip_id="B1", route_id="1", direction_id=1, delay_seconds=0, start_time="08:15:00"),
        TripSnapshot(trip_id="B2", route_id="1", direction_id=1, delay_seconds=0, start_time="08:45:00"),
    ]
    metrics = analyzer.calculate_headway_metrics(trips)
    assert len(metrics) == 2
    assert {m.scheduled_headway_min for m in metrics} == {30.0}
    assert all(m.observed_headway_min == m.scheduled_headway_min for m in metrics)


def test_early_trips_count_against_route_on_time():
    analyzer = ReliabilityAnalyzer()
    trips = [
        TripSnapshot(trip_id="T1", route_id="9", vehicle_id="V1", has_vehicle_assigned=True, delay_seconds=60),
        TripSnapshot(trip_id="T2", route_id="9", vehicle_id="V2", has_vehicle_assigned=True, delay_seconds=-90),
        TripSnapshot(trip_id="T3", route_id="9", vehicle_id="V3", has_vehicle_assigned=True, delay_seconds=-120),
    ]
    vehicles = [
        VehicleSnapshot(vehicle_id="V1", trip_id="T1", route_id="9"),
        VehicleSnapshot(vehicle_id="V2", trip_id="T2", route_id="9"),
        VehicleSnapshot(vehicle_id="V3", trip_id="T3", route_id="9"),
    ]
    snapshot = analyzer.analyze(vehicles, trips)
    route = next(r for r in snapshot.route_metrics if r.route_id == "9")
    assert route.on_time_pct == 33.33


def test_e2e_mock_feeds_ghost_and_canceled_buckets(mock_gtfs_rt_bytes):
    vp_bytes, tu_bytes = mock_gtfs_rt_bytes
    fetcher = FeedFetcher()
    vehicles, _ = fetcher.parse_vehicle_positions(vp_bytes)
    trips, _ = fetcher.parse_trip_updates(tu_bytes)
    snapshot = ReliabilityAnalyzer().analyze(vehicles, trips)
    assert snapshot.total_scheduled_trips == 5
    ghost_ids = {g["trip_id"] for g in snapshot.sample_ghost_trips}
    assert ghost_ids == {"trip_103", "trip_105"}
    assert snapshot.delay_distribution.canceled == 1
    canceled = [t for t in trips if t.trip_id == "trip_104"][0]
    assert canceled.is_canceled is True


def test_sample_scan_with_foreign_preset_stays_twin_cities(tmp_path):
    latest = tmp_path / "latest.json"
    history = tmp_path / "history.json"
    report = tmp_path / "RELIABILITY.md"
    code = main([
        "scan", "--preset", "sf", "--sample", "--save",
        "--latest-file", str(latest),
        "--history-file", str(history),
        "--report-file", str(report),
        "--quiet",
    ])
    assert code == 0
    data = json.loads(latest.read_text(encoding="utf-8"))
    assert data["source"] == "sample"
    assert data["city"] == config.CITY_NAME


def test_history_defaults_to_unbounded(tmp_path, sample_snapshot):
    from src.reporter import ReportGenerator

    history_file = tmp_path / "history.json"
    reporter = ReportGenerator(history_path=history_file)
    for _ in range(3):
        history = reporter.update_history_json(sample_snapshot, history_path=history_file)
    assert len(history) == 3


def test_history_explicit_cap_still_trims(tmp_path, sample_snapshot):
    from src.reporter import ReportGenerator

    history_file = tmp_path / "history.json"
    reporter = ReportGenerator(history_path=history_file)
    for _ in range(3):
        history = reporter.update_history_json(
            sample_snapshot, history_path=history_file, max_entries=2
        )
    assert len(history) == 2


def test_scan_all_rejects_sample():
    from src.cli import run_scan_all
    import argparse

    args = argparse.Namespace(sample=True, presets=None)
    assert run_scan_all(args) == 1


def test_scan_all_skips_keyed_without_env(monkeypatch):
    for var in ["CTA_API_KEY", "MTA_API_KEY", "BAY_AREA_511_KEY", "WMATA_API_KEY",
                "TRIMET_APP_ID", "LAMETRO_API_KEY", "OBA_API_KEY", "SOCRATA_API_KEY"]:
        monkeypatch.delenv(var, raising=False)
    assert main(["scan-all", "--presets", "chicago,sf,dc,portland"]) == 0

def test_scan_all_unknown_preset_fails():
    assert main(["scan-all", "--presets", "atlantis"]) == 1


def test_resolve_api_key_order(monkeypatch):
    preset = config.get_preset("chicago")
    monkeypatch.delenv("CTA_API_KEY", raising=False)
    monkeypatch.delenv("SOCRATA_API_KEY", raising=False)
    assert config.resolve_api_key(preset) is None
    # A Socrata group token must not leak into an unrelated provider.
    monkeypatch.setenv("SOCRATA_API_KEY", "socrata-123")
    assert config.resolve_api_key(preset) is None
    monkeypatch.setenv("CTA_API_KEY", "cta-456")
    assert config.resolve_api_key(preset) == "cta-456"
    assert config.resolve_api_key(preset, cli_key="flag-789") == "flag-789"


def test_nyc_needs_no_key():
    # Verified live 2026-10-22: api-endpoint.mta.info serves the full
    # NYCT GTFS-RT feed (vehicles + trip updates) with no x-api-key.
    assert config.get_preset("nyc")["requires_key"] is False


def test_seattle_needs_no_key():
    # Verified live 2026-10-05: OBA realtime endpoints return identical data
    # with a valid token, a garbage key, and no key at all.
    assert config.get_preset("seattle")["requires_key"] is False


def test_group_key_resolves_only_within_group(monkeypatch):
    socrata_preset = {"id": "soc", "requires_key": True, "key_group": "socrata"}
    monkeypatch.delenv("CTA_API_KEY", raising=False)
    monkeypatch.delenv("SOCRATA_API_KEY", raising=False)
    assert config.resolve_api_key(socrata_preset) is None
    monkeypatch.setenv("SOCRATA_API_KEY", "socrata-123")
    assert config.resolve_api_key(socrata_preset) == "socrata-123"
    # Same token does not unskip an unrelated keyed city.
    assert config.resolve_api_key(config.get_preset("chicago")) is None


def test_int_env_invalid_value_falls_back(monkeypatch):
    monkeypatch.setenv("GBT_EARLY_SEC", "abc")
    assert config._int_env("GBT_EARLY_SEC", -60) == -60
    monkeypatch.setenv("GBT_EARLY_SEC", "-30")
    assert config._int_env("GBT_EARLY_SEC", -60) == -30
    monkeypatch.delenv("GBT_EARLY_SEC", raising=False)
    assert config._int_env("GBT_EARLY_SEC", -60) == -60


def test_scan_all_accepts_api_key_flag():
    args = build_parser().parse_args(["scan-all", "--api-key", "shared-key"])
    assert args.api_key == "shared-key"


def test_phoenix_preset_requires_key():
    preset = config.get_preset("phoenix")
    assert preset["requires_key"] is True
    assert preset["key_env_var"] == "PHOENIX_API_KEY"
    assert preset["key_param"] == "apiKey"
    assert "apiKey=" not in preset["vp_url"]
    assert "apiKey=" not in preset["tu_url"]


def test_reporter_survives_sparse_history_rows():
    from src.models import ReliabilitySnapshot
    from src.reporter import ReportGenerator

    snapshot = ReliabilitySnapshot(scan_time="2026-01-01T00:00:00+00:00", agency="X")
    history = [
        {"scan_time": "2026-01-01T00:00:00+00:00", "mean_delay_sec": None},
        {"scan_time": "2026-01-01T01:00:00+00:00", "ghost_bus_rate_pct": 2.0,
         "overall_on_time_pct": 60.0, "total_scheduled_trips": 10,
         "total_tracked_vehicles": 5, "total_ghost_trips": 2, "mean_delay_sec": 30.0},
    ]
    markdown = ReportGenerator().generate_markdown(snapshot, history)
    assert "N/A" in markdown


def test_analyzer_no_delay_samples_mean_is_none():
    analyzer = ReliabilityAnalyzer()
    trips = [TripSnapshot(trip_id="T1", route_id="9", vehicle_id="V1", has_vehicle_assigned=True)]
    vehicles = [VehicleSnapshot(vehicle_id="V1", trip_id="T1", route_id="9")]
    snapshot = analyzer.analyze(vehicles, trips)
    assert snapshot.mean_delay_sec is None
    assert snapshot.median_delay_sec is None
    route = snapshot.route_metrics[0]
    assert route.avg_delay_sec is None
    assert route.max_delay_sec is None


def test_analyzer_counts_unique_vehicles_only():
    analyzer = ReliabilityAnalyzer()
    trips = [TripSnapshot(trip_id="T1", route_id="9", vehicle_id="V1", has_vehicle_assigned=True, delay_seconds=10)]
    vehicles = [
        VehicleSnapshot(vehicle_id="V1", trip_id="T1", route_id="9"),
        VehicleSnapshot(vehicle_id="V1", trip_id="T1", route_id="9"),
        VehicleSnapshot(vehicle_id="V2", trip_id="T1", route_id="9"),
    ]
    snapshot = analyzer.analyze(vehicles, trips)
    assert snapshot.total_tracked_vehicles == 2


def test_analyzer_early_route_appears_in_most_delayed():
    analyzer = ReliabilityAnalyzer()
    trips = [
        TripSnapshot(trip_id="T1", route_id="9", vehicle_id="V1", has_vehicle_assigned=True, delay_seconds=-300),
        TripSnapshot(trip_id="T2", route_id="9", vehicle_id="V2", has_vehicle_assigned=True, delay_seconds=-240),
    ]
    vehicles = [
        VehicleSnapshot(vehicle_id="V1", trip_id="T1", route_id="9"),
        VehicleSnapshot(vehicle_id="V2", trip_id="T2", route_id="9"),
    ]
    snapshot = analyzer.analyze(vehicles, trips)
    assert [r.route_id for r in snapshot.most_delayed_routes] == ["9"]


def test_fetcher_position_without_coordinates_is_none():
    import struct

    def varint(n):
        out = b""
        while True:
            byte = n & 0x7F
            n >>= 7
            out += bytes([byte | 0x80]) if n else bytes([byte])
            if not n:
                break
        return out

    def ld(field, payload):
        return varint((field << 3) | 2) + varint(len(payload)) + payload

    def f32(field, value):
        return varint((field << 3) | 5) + struct.pack("<f", value)

    # Position carries bearing only (field 3). Latitude and longitude absent.
    pos = f32(3, 90.0)
    veh = ld(8, ld(1, b"bus1")) + ld(2, pos)
    ent = ld(1, b"e1") + ld(4, veh)
    vehicles, _ = FeedFetcher().parse_vehicle_positions(ld(2, ent))
    assert len(vehicles) == 1
    assert vehicles[0].latitude is None
    assert vehicles[0].longitude is None
    assert vehicles[0].bearing == pytest.approx(90.0)


def test_fetcher_deleted_and_new_relationships():
    from google.transit import gtfs_realtime_pb2

    def build(rel_value):
        feed = gtfs_realtime_pb2.FeedMessage()
        feed.header.gtfs_realtime_version = "2.0"
        entity = feed.entity.add()
        entity.id = "e1"
        entity.trip_update.trip.trip_id = "T1"
        entity.trip_update.trip.route_id = "9"
        entity.trip_update.trip.schedule_relationship = rel_value
        return feed.SerializeToString()

    trips, _ = FeedFetcher().parse_trip_updates(build(gtfs_realtime_pb2.TripDescriptor.DELETED))
    assert trips[0].schedule_relationship == "DELETED"
    assert trips[0].is_canceled is True

    trips, _ = FeedFetcher().parse_trip_updates(build(gtfs_realtime_pb2.TripDescriptor.NEW))
    assert trips[0].schedule_relationship == "NEW"
    assert trips[0].is_canceled is False


def test_report_only_fallback_scan_writes_report(tmp_path):
    import argparse

    from src.cli import run_scan

    latest = tmp_path / "latest.json"
    history = tmp_path / "history.json"
    report = tmp_path / "REL.md"
    args = argparse.Namespace(
        preset=None, live=False, sample=False, api_key=None,
        vp_feed="/nonexistent-vp-123.pb", tu_feed="/nonexistent-tu-123.pb",
        agency=None, city=None, transit_system=None, region=None,
        save=False, report=True, quiet=True, fallback_sample=True,
        latest_file=str(latest), history_file=str(history),
        report_file=str(report), debug=False,
    )
    assert run_scan(args) == 0
    assert report.is_file()
    assert not latest.exists()
    assert "SAMPLE" in report.read_text(encoding="utf-8")
