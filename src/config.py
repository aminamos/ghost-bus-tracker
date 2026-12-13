"""Configuration settings and constants for Ghost Bus Tracker."""

import os
from pathlib import Path

# Base Paths
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = Path(os.getenv("GBT_DATA_DIR", str(BASE_DIR / "data")))
SAMPLE_DIR = BASE_DIR / "sample_data"

LATEST_FILE = DATA_DIR / "latest.json"
HISTORY_FILE = DATA_DIR / "history.json"
REPORT_FILE = Path(os.getenv("GBT_REPORT_PATH", str(BASE_DIR / "RELIABILITY.md")))

SAMPLE_VP_FILE = SAMPLE_DIR / "vehiclepositions_sample.pb"
SAMPLE_TU_FILE = SAMPLE_DIR / "tripupdates_sample.pb"
SAMPLE_SCHEDULES_FILE = SAMPLE_DIR / "schedules_sample.json"

# Feed URLs (Twin Cities Metro Transit by default)
DEFAULT_VP_URL = "https://svc.metrotransit.org/mtgtfs/vehiclepositions.pb"
DEFAULT_TU_URL = "https://svc.metrotransit.org/mtgtfs/tripupdates.pb"
DEFAULT_NEXTRIP_ROUTES_URL = "https://svc.metrotransit.org/nextrip/routes"
DEFAULT_NEXTRIP_STOPS_URL = "https://svc.metrotransit.org/nextrip/stops"

VEHICLE_POSITIONS_URL = os.getenv("GBT_VP_URL", DEFAULT_VP_URL)
TRIP_UPDATES_URL = os.getenv("GBT_TU_URL", DEFAULT_TU_URL)
AGENCY_NAME = os.getenv("GBT_AGENCY_NAME", "Metro Transit (Twin Cities)")
CITY_NAME = os.getenv("GBT_CITY_NAME", "Minneapolis–Saint Paul, MN")
TRANSIT_SYSTEM = os.getenv("GBT_TRANSIT_SYSTEM", "Metro Transit")
REGION_NAME = os.getenv("GBT_REGION_NAME", "Twin Cities Metropolitan Area, Minnesota")
STATE_NAME = os.getenv("GBT_STATE_NAME", "Minnesota")
COUNTRY_NAME = os.getenv("GBT_COUNTRY_NAME", "USA")

def _int_env(name, default):
    """Reads an integer env var; invalid values fall back to the default."""
    raw = os.getenv(name)
    if raw is None:
        return default
    try:
        return int(raw)
    except ValueError:
        return default


# Reliability Thresholds (seconds)
# Early: departure is more than 60s ahead of schedule (causes riders to miss the bus!)
EARLY_THRESHOLD_SEC = _int_env("GBT_EARLY_SEC", -60)

# On-time: from 60s early up to 300s (5 minutes) late
ON_TIME_THRESHOLD_SEC = _int_env("GBT_ON_TIME_SEC", 300)

# Minor delay: between 300s (5m) and 900s (15m) late
MINOR_DELAY_THRESHOLD_SEC = _int_env("GBT_MINOR_DELAY_SEC", 900)

# Max historical snapshots to retain in history.json (0 = keep all, forever).
# Steady state is ~48 scans/day, a few MB per year, so the default is unbounded.
MAX_HISTORY_SNAPSHOTS = _int_env("GBT_MAX_HISTORY", 0)

# Same key for similar endpoints: a preset's VP and TU feeds always share the
# preset's own key (run_scan applies it to both URLs). Cross-provider sharing
# happens only inside a declared auth group: presets carrying the same
# key_group fall back to that group's env var when their agency variable is
# unset. Socrata/Tyler Tech portals share one app token across all datasets,
# so Socrata-backed presets declare key_group "socrata" instead of getting
# per-agency variables. No current preset is Socrata-backed; the mechanism
# waits for the first one.
SHARED_KEY_GROUP_ENV = {"socrata": "SOCRATA_API_KEY"}


def resolve_api_key(preset, cli_key=None):
    """Resolves the API key for a preset: CLI flag, agency env, group env."""
    if cli_key:
        return cli_key
    if preset:
        env_var = preset.get("key_env_var")
        if env_var and os.getenv(env_var):
            return os.getenv(env_var)
        group = preset.get("key_group")
        group_env = SHARED_KEY_GROUP_ENV.get(group) if group else None
        if group_env and os.getenv(group_env):
            return os.getenv(group_env)
    return None

# HTTP Request Timeout (seconds)
REQUEST_TIMEOUT_SEC = _int_env("GBT_REQUEST_TIMEOUT", 15)
USER_AGENT = "GhostBusTracker/0.1.0 (+https://github.com/aminamos/ghost-bus-tracker)"

# Built-in City and Transit Agency Presets
AGENCY_PRESETS = {
    "twin-cities": {
        "id": "twin-cities",
        "name": "Metro Transit",
        "agency": "Metro Transit (Twin Cities)",
        "city": "Minneapolis–Saint Paul, MN",
        "region": "Twin Cities Metropolitan Area, Minnesota",
        "state": "Minnesota",
        "country": "USA",
        "vp_url": "https://svc.metrotransit.org/mtgtfs/vehiclepositions.pb",
        "tu_url": "https://svc.metrotransit.org/mtgtfs/tripupdates.pb",
        "requires_key": False,
        "description": "Minneapolis–St. Paul bus network, METRO Light Rail (Blue & Green lines), and BRT.",
    },
    "chicago": {
        "id": "chicago",
        "name": "CTA",
        "agency": "Chicago Transit Authority",
        "city": "Chicago, IL",
        "region": "Chicagoland / Cook County, Illinois",
        "state": "Illinois",
        "country": "USA",
        "vp_url": "https://transitdata.transitchicago.com/GtfsRealtime/VehiclePositions.pb",
        "tu_url": "https://transitdata.transitchicago.com/GtfsRealtime/TripUpdates.pb",
        "requires_key": True,
        "key_env_var": "CTA_API_KEY",
        "key_param": "key",
        "key_url": "https://www.transitchicago.com/developers/bustracker/",
        "description": "Chicago 'L' rapid transit and urban bus fleet (origin of the 'ghost bus' phenomenon).",
    },
    "boston": {
        "id": "boston",
        "name": "MBTA",
        "agency": "Massachusetts Bay Transportation Authority",
        "city": "Boston, MA",
        "region": "Greater Boston, Massachusetts",
        "state": "Massachusetts",
        "country": "USA",
        "vp_url": "https://cdn.mbta.com/realtime/VehiclePositions.pb",
        "tu_url": "https://cdn.mbta.com/realtime/TripUpdates.pb",
        "requires_key": False,
        "description": "Greater Boston subway, light rail, trolley, and bus network.",
    },
    "nyc": {
        "id": "nyc",
        "name": "MTA",
        "agency": "Metropolitan Transportation Authority",
        "city": "New York, NY",
        "region": "New York Metropolitan Area",
        "state": "New York",
        "country": "USA",
        "vp_url": "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs",
        "tu_url": "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs",
        "requires_key": False,
        "description": "New York City Subway and regional bus network.",
    },
    "sf": {
        "id": "sf",
        "name": "SFMTA",
        "agency": "San Francisco Municipal Transportation Agency",
        "city": "San Francisco, CA",
        "region": "San Francisco Bay Area, California",
        "state": "California",
        "country": "USA",
        "vp_url": "https://api.511.org/transit/vehiclepositions?agency=SF",
        "tu_url": "https://api.511.org/transit/tripupdates?agency=SF",
        "requires_key": True,
        "key_env_var": "BAY_AREA_511_KEY",
        "key_param": "api_key",
        "key_url": "https://511.org/open-data/token",
        "description": "San Francisco Muni Metro, historic streetcars, cable cars, and urban bus fleet.",
    },
    "philly": {
        "id": "philly",
        "name": "SEPTA",
        "agency": "Southeastern Pennsylvania Transportation Authority",
        "city": "Philadelphia, PA",
        "region": "Greater Philadelphia / Delaware Valley, Pennsylvania",
        "state": "Pennsylvania",
        "country": "USA",
        "vp_url": "https://www3.septa.org/gtfsrt/septa-pa-us/Vehicle/rtVehiclePosition.pb",
        "tu_url": "https://www3.septa.org/gtfsrt/septa-pa-us/Trip/rtTripUpdates.pb",
        "requires_key": False,
        "description": "Greater Philadelphia subway, trolley, Norristown High Speed Line, and 120+ bus routes.",
    },
    "dc": {
        "id": "dc",
        "name": "WMATA",
        "agency": "Washington Metropolitan Area Transit Authority",
        "city": "Washington, DC",
        "region": "Washington Metropolitan Area (DC, MD, VA)",
        "state": "District of Columbia",
        "country": "USA",
        "vp_url": "https://api.wmata.com/gtfs/bus-gtfs-rt/vehiclepositions.pb",
        "tu_url": "https://api.wmata.com/gtfs/bus-gtfs-rt/tripupdates.pb",
        "requires_key": True,
        "key_env_var": "WMATA_API_KEY",
        "key_header": "api_key",
        "key_url": "https://developer.wmata.com/",
        "description": "Washington Metrorail and extensive Metrobus network across DC, Maryland, and Northern Virginia.",
    },
    "la": {
        "id": "la",
        "name": "LA Metro",
        "agency": "Los Angeles County Metropolitan Transportation Authority",
        "city": "Los Angeles, CA",
        "region": "Los Angeles County, California",
        "state": "California",
        "country": "USA",
        "vp_url": "https://api.goswift.ly/real-time/lametro/gtfs-rt-vehicle-positions",
        "tu_url": "https://api.goswift.ly/real-time/lametro/gtfs-rt-trip-updates",
        "requires_key": True,
        "key_env_var": "LAMETRO_API_KEY",
        "key_header": "Authorization",
        "key_url": "https://goswift.ly/realtime-api-key",
        "description": "Los Angeles County bus fleet and Metro Rail via Swiftly GTFS-RT (bus endpoints).",
    },
    "seattle": {
        "id": "seattle",
        "name": "Sound Transit & KCM",
        "agency": "King County Metro / Sound Transit",
        "city": "Seattle, WA",
        "region": "Central Puget Sound Region, Washington",
        "state": "Washington",
        "country": "USA",
        "vp_url": "https://api.pugetsound.onebusaway.org/api/gtfs_realtime/vehicle-positions-for-agency/40.pb",
        "tu_url": "https://api.pugetsound.onebusaway.org/api/gtfs_realtime/trip-updates-for-agency/40.pb",
        # OBA documents an API key, but the realtime protobuf endpoints do not
        # enforce it (verified live 2026-10-05: identical results with a valid
        # token, a garbage key, and no key). requires_key stays False so
        # scan-all does not skip Seattle; flip back if OBA starts enforcing.
        "requires_key": False,
        "key_env_var": "OBA_API_KEY",
        "key_param": "key",
        "key_url": "https://www.soundtransit.org/help-contacts/business-information/open-transit-data-otd",
        "description": "Seattle and Puget Sound Link Light Rail, Sounder trains, and buses via OneBusAway (agency 40).",
    },
    "denver": {
        "id": "denver",
        "name": "RTD",
        "agency": "Regional Transportation District",
        "city": "Denver, CO",
        "region": "Denver Metropolitan Area, Colorado",
        "state": "Colorado",
        "country": "USA",
        "vp_url": "https://www.rtd-denver.com/files/gtfs-rt/VehiclePosition.pb",
        "tu_url": "https://www.rtd-denver.com/files/gtfs-rt/TripUpdate.pb",
        "requires_key": False,
        "description": "Denver Front Range commuter rail (A, B, G, N lines), light rail, and regional bus grid.",
    },
    "portland": {
        "id": "portland",
        "name": "TriMet",
        "agency": "Tri-County Metropolitan Transportation District of Oregon",
        "city": "Portland, OR",
        "region": "Portland Metropolitan Area, Oregon",
        "state": "Oregon",
        "country": "USA",
        "vp_url": "https://developer.trimet.org/ws/V1/VehiclePositions.pb",
        "tu_url": "https://developer.trimet.org/ws/V1/TripUpdates.pb",
        "requires_key": True,
        "key_env_var": "TRIMET_APP_ID",
        "key_param": "appID",
        "key_url": "https://developer.trimet.org/",
        "description": "Portland MAX light rail, WES commuter rail, Portland Streetcar, and frequent-service bus network (co-inventors of GTFS).",
    },
    "atlanta": {
        "id": "atlanta",
        "name": "MARTA",
        "agency": "Metropolitan Atlanta Rapid Transit Authority",
        "city": "Atlanta, GA",
        "region": "Metro Atlanta (Fulton, DeKalb, Clayton Counties), Georgia",
        "state": "Georgia",
        "country": "USA",
        "vp_url": "https://gtfs-rt.itsmarta.com/TMGTFSRealTimeWebService/vehicle/vehiclepositions.pb",
        "tu_url": "https://gtfs-rt.itsmarta.com/TMGTFSRealTimeWebService/tripupdate/tripupdates.pb",
        "requires_key": False,
        "description": "Metro Atlanta heavy rail system (Red, Gold, Blue, Green lines), Atlanta Streetcar, and bus fleet.",
    },
    "toronto": {
        "id": "toronto",
        "name": "TTC",
        "agency": "Toronto Transit Commission",
        "city": "Toronto, ON",
        "region": "Greater Toronto Area, Ontario",
        "state": "Ontario",
        "country": "Canada",
        "vp_url": "https://gtfsrt.ttc.ca/vehicles/position?format=binary",
        "tu_url": "https://gtfsrt.ttc.ca/trips/update?format=binary",
        "requires_key": False,
        "description": "Third largest urban transit system in North America: Toronto Subway (Lines 1-4), iconic streetcar network, and extensive bus routes.",
    },
    "austin": {
        "id": "austin",
        "name": "CapMetro",
        "agency": "Capital Metropolitan Transportation Authority",
        "city": "Austin, TX",
        "region": "Austin–Round Rock Metropolitan Area, Texas",
        "state": "Texas",
        "country": "USA",
        "vp_url": "https://data.texas.gov/download/eiei-9rpf/application%2Foctet-stream",
        "tu_url": "https://data.texas.gov/download/rmk2-acnw/application%2Foctet-stream",
        "requires_key": False,
        "description": "Capital Metropolitan Transportation Authority GTFS-RT feed for Austin, TX.",
    },
    "phoenix": {
        "id": "phoenix",
        "name": "Valley Metro",
        "agency": "Valley Metro",
        "city": "Phoenix, AZ",
        "region": "Phoenix–Mesa Metropolitan Area, Arizona",
        "state": "Arizona",
        "country": "USA",
        "vp_url": "https://app.mecatran.com/utw/ws/gtfsfeed/vehicles/valleymetro",
        "tu_url": "https://app.mecatran.com/utw/ws/gtfsfeed/realtime/valleymetro",
        "requires_key": True,
        "key_env_var": "PHOENIX_API_KEY",
        "key_param": "apiKey",
        "key_url": "https://app.mecatran.com/utw/",
        "description": "Valley Metro GTFS-RT feed for Phoenix, AZ.",
    },
    "pittsburgh": {
        "id": "pittsburgh",
        "name": "PRT",
        "agency": "Pittsburgh Regional Transit",
        "city": "Pittsburgh, PA",
        "region": "Pittsburgh Metropolitan Area, Pennsylvania",
        "state": "Pennsylvania",
        "country": "USA",
        "vp_url": "https://truetime.portauthority.org/gtfsrt-bus/vehicles",
        "tu_url": "https://truetime.portauthority.org/gtfsrt-bus/trips",
        "requires_key": False,
        "description": "Pittsburgh Regional Transit GTFS-RT feed for Pittsburgh, PA.",
    },
    "edmonton": {
        "id": "edmonton",
        "name": "ETS",
        "agency": "Edmonton Transit Service",
        "city": "Edmonton, AB",
        "region": "Edmonton Metropolitan Region, Alberta",
        "state": "Alberta",
        "country": "Canada",
        "vp_url": "http://gtfs.edmonton.ca/TMGTFSRealTimeWebService/Vehicle/VehiclePositions.pb",
        "tu_url": "http://gtfs.edmonton.ca/TMGTFSRealTimeWebService/TripUpdate/TripUpdates.pb",
        "requires_key": False,
        "description": "Edmonton Transit Service GTFS-RT feed for Edmonton, AB.",
    },
    "halifax": {
        "id": "halifax",
        "name": "Halifax Transit",
        "agency": "Halifax Transit",
        "city": "Halifax, NS",
        "region": "Halifax Regional Municipality, Nova Scotia",
        "state": "Nova Scotia",
        "country": "Canada",
        "vp_url": "http://gtfs.halifax.ca/realtime/Vehicle/VehiclePositions.pb",
        "tu_url": "http://gtfs.halifax.ca/realtime/TripUpdate/TripUpdates.pb",
        "requires_key": False,
        "description": "Halifax Transit GTFS-RT feed for Halifax, NS.",
    },
    "orlando": {
        "id": "orlando",
        "name": "LYNX",
        "agency": "Central Florida Regional Transportation Authority",
        "city": "Orlando, FL",
        "region": "Orlando Metropolitan Area, Florida",
        "state": "Florida",
        "country": "USA",
        "vp_url": "http://gtfsrt.golynx.com/gtfsrt/GTFS_VehiclePositions.pb",
        "tu_url": "http://gtfsrt.golynx.com/gtfsrt/GTFS_TripUpdates.pb",
        "requires_key": False,
        "description": "Central Florida Regional Transportation Authority GTFS-RT feed for Orlando, FL.",
    },
    "broward": {
        "id": "broward",
        "name": "Broward County Transit",
        "agency": "Broward County Transit",
        "city": "Fort Lauderdale, FL",
        "region": "Broward County, Florida",
        "state": "Florida",
        "country": "USA",
        "vp_url": "https://bctgtfs.broward.org/google_transit/VehiclePositions.pb",
        "tu_url": "https://bctgtfs.broward.org/google_transit/TripUpdates.pb",
        "requires_key": False,
        "description": "Broward County Transit GTFS-RT feed for Fort Lauderdale, FL.",
    },
    "albany": {
        "id": "albany",
        "name": "CDTA",
        "agency": "Capital District Transportation Authority",
        "city": "Albany, NY",
        "region": "Capital District, New York",
        "state": "New York",
        "country": "USA",
        "vp_url": "http://gtfs.cdta.org:8080/gtfsrealtime/VehiclePositions",
        "tu_url": "http://gtfs.cdta.org:8080/gtfsrealtime/TripUpdates",
        "requires_key": False,
        "description": "Capital District Transportation Authority GTFS-RT feed for Albany, NY.",
    },
    "lansing": {
        "id": "lansing",
        "name": "CATA",
        "agency": "Capital Area Transportation Authority",
        "city": "Lansing, MI",
        "region": "Lansing Metropolitan Area, Michigan",
        "state": "Michigan",
        "country": "USA",
        "vp_url": "http://developers.cata.org/gtfsrt/vehicle/vehiclepositions.pb",
        "tu_url": "http://developers.cata.org/gtfsrt/tripupdate/tripupdates.pb",
        "requires_key": False,
        "description": "Capital Area Transportation Authority GTFS-RT feed for Lansing, MI.",
    },
    "champaign-urbana": {
        "id": "champaign-urbana",
        "name": "MTD",
        "agency": "Champaign-Urbana Mass Transit District",
        "city": "Champaign–Urbana, IL",
        "region": "Champaign County, Illinois",
        "state": "Illinois",
        "country": "USA",
        "vp_url": "https://gtfs-rt.mtd.org/vehicle-positions",
        "tu_url": "https://gtfs-rt.mtd.org/trip-updates",
        "requires_key": False,
        "description": "Champaign-Urbana Mass Transit District GTFS-RT feed for Champaign–Urbana, IL.",
    },
    "cincinnati": {
        "id": "cincinnati",
        "name": "Metro",
        "agency": "Southwest Ohio Regional Transit Authority",
        "city": "Cincinnati, OH",
        "region": "Cincinnati Metropolitan Area, Ohio",
        "state": "Ohio",
        "country": "USA",
        "vp_url": "https://tmgtfsprd.sorttrpcloud.com/TMGTFSRealTimeWebService/vehicle/vehiclepositions.pb",
        "tu_url": "https://tmgtfsprd.sorttrpcloud.com/TMGTFSRealTimeWebService/tripupdate/tripupdates.pb",
        "requires_key": False,
        "description": "Southwest Ohio Regional Transit Authority GTFS-RT feed for Cincinnati, OH.",
    },
    "hartford": {
        "id": "hartford",
        "name": "CTtransit",
        "agency": "Connecticut Transit",
        "city": "Hartford, CT",
        "region": "Hartford Metropolitan Area, Connecticut",
        "state": "Connecticut",
        "country": "USA",
        "vp_url": "https://cttprdtmgtfs.ctttrpcloud.com/TMGTFSRealTimeWebService/Vehicle/VehiclePositions.pb",
        "tu_url": "https://cttprdtmgtfs.ctttrpcloud.com/TMGTFSRealTimeWebService/TripUpdate/TripUpdates.pb",
        "requires_key": False,
        "description": "Connecticut Transit GTFS-RT feed for Hartford, CT.",
    },
    "des-moines": {
        "id": "des-moines",
        "name": "DART",
        "agency": "Des Moines Area Regional Transit Authority",
        "city": "Des Moines, IA",
        "region": "Des Moines Metropolitan Area, Iowa",
        "state": "Iowa",
        "country": "USA",
        "vp_url": "https://www.ridedart.com/gtfs/real-time/vehicle-positions",
        "tu_url": "https://www.ridedart.com/gtfs/real-time/trip-updates",
        "requires_key": False,
        "description": "Des Moines Area Regional Transit Authority GTFS-RT feed for Des Moines, IA.",
    },
    "duluth": {
        "id": "duluth",
        "name": "DTA",
        "agency": "Duluth Transit Authority",
        "city": "Duluth, MN",
        "region": "Duluth–Superior Metropolitan Area, Minnesota",
        "state": "Minnesota",
        "country": "USA",
        "vp_url": "https://duluthtransit.com/gtfsrt/Vehicle/VehiclePositions.pb",
        "tu_url": "https://duluthtransit.com/gtfsrt/TripUpdate/TripUpdates.pb",
        "requires_key": False,
        "description": "Duluth Transit Authority GTFS-RT feed for Duluth, MN.",
    },
    "durham": {
        "id": "durham",
        "name": "DRT",
        "agency": "Durham Region Transit",
        "city": "Durham, ON",
        "region": "Regional Municipality of Durham, Ontario",
        "state": "Ontario",
        "country": "Canada",
        "vp_url": "https://drtonline.durhamregiontransit.com/gtfsrealtime/VehiclePositions",
        "tu_url": "https://drtonline.durhamregiontransit.com/gtfsrealtime/TripUpdates",
        "requires_key": False,
        "description": "Durham Region Transit GTFS-RT feed for Durham, ON.",
    },
    "cleveland": {
        "id": "cleveland",
        "name": "GCRTA",
        "agency": "Greater Cleveland Regional Transit Authority",
        "city": "Cleveland, OH",
        "region": "Cleveland Metropolitan Area, Ohio",
        "state": "Ohio",
        "country": "USA",
        "vp_url": "https://gtfs-rt.gcrta.vontascloud.com/TMGTFSRealTimeWebService/Vehicle/VehiclePositions.pb",
        "tu_url": "https://gtfs-rt.gcrta.vontascloud.com/TMGTFSRealTimeWebService/TripUpdate/TripUpdates.pb",
        "requires_key": False,
        "description": "Greater Cleveland Regional Transit Authority GTFS-RT feed for Cleveland, OH.",
    },
    "guelph": {
        "id": "guelph",
        "name": "Guelph Transit",
        "agency": "Guelph Transit",
        "city": "Guelph, ON",
        "region": "City of Guelph, Ontario",
        "state": "Ontario",
        "country": "Canada",
        "vp_url": "https://glphprdtmgtfs.glphtrpcloud.com/tmgtfsrealtimewebservice/vehicle/vehiclepositions.pb",
        "tu_url": "https://glphprdtmgtfs.glphtrpcloud.com/tmgtfsrealtimewebservice/tripupdate/tripupdates.pb",
        "requires_key": False,
        "description": "Guelph Transit GTFS-RT feed for Guelph, ON.",
    },
    "hamilton": {
        "id": "hamilton",
        "name": "HSR",
        "agency": "Hamilton Street Railway",
        "city": "Hamilton, ON",
        "region": "City of Hamilton, Ontario",
        "state": "Ontario",
        "country": "Canada",
        "vp_url": "https://opendata.hamilton.ca/GTFS-RT/GTFS_VehiclePositions.pb",
        "tu_url": "https://opendata.hamilton.ca/GTFS-RT/GTFS_TripUpdates.pb",
        "requires_key": False,
        "description": "Hamilton Street Railway GTFS-RT feed for Hamilton, ON.",
    },
    "kingston": {
        "id": "kingston",
        "name": "Kingston Transit",
        "agency": "Kingston Transit",
        "city": "Kingston, ON",
        "region": "City of Kingston, Ontario",
        "state": "Ontario",
        "country": "Canada",
        "vp_url": "https://api.cityofkingston.ca/gtfs-realtime/vehicleupdates.pb",
        "tu_url": "https://api.cityofkingston.ca/gtfs-realtime/tripupdates.pb",
        "requires_key": False,
        "description": "Kingston Transit GTFS-RT feed for Kingston, ON.",
    },
    "london": {
        "id": "london",
        "name": "LTC",
        "agency": "London Transit Commission",
        "city": "London, ON",
        "region": "City of London, Ontario",
        "state": "Ontario",
        "country": "Canada",
        "vp_url": "http://gtfs.ltconline.ca/Vehicle/VehiclePositions.pb",
        "tu_url": "http://gtfs.ltconline.ca/TripUpdate/TripUpdates.pb",
        "requires_key": False,
        "description": "London Transit Commission GTFS-RT feed for London, ON.",
    },
    "st-louis": {
        "id": "st-louis",
        "name": "Metro Transit",
        "agency": "Metro Transit (Bi-State Development)",
        "city": "St. Louis, MO",
        "region": "St. Louis Metropolitan Area, Missouri",
        "state": "Missouri",
        "country": "USA",
        "vp_url": "https://www.metrostlouis.org/RealTimeData/StlRealTimeVehicles.pb",
        "tu_url": "http://www.metrostlouis.org/RealTimeData/StlRealTimeTrips.pb",
        "requires_key": False,
        "description": "Metro Transit (Bi-State Development) GTFS-RT feed for St. Louis, MO.",
    },
    "madison": {
        "id": "madison",
        "name": "Metro Transit",
        "agency": "Metro Transit (City of Madison)",
        "city": "Madison, WI",
        "region": "Madison Metropolitan Area, Wisconsin",
        "state": "Wisconsin",
        "country": "USA",
        "vp_url": "https://metromap.cityofmadison.com/gtfsrt/vehicles",
        "tu_url": "https://metromap.cityofmadison.com/gtfsrt/trips",
        "requires_key": False,
        "description": "Metro Transit (City of Madison) GTFS-RT feed for Madison, WI.",
    },
    "miway": {
        "id": "miway",
        "name": "MiWay",
        "agency": "MiWay",
        "city": "Mississauga, ON",
        "region": "City of Mississauga, Ontario",
        "state": "Ontario",
        "country": "Canada",
        "vp_url": "https://www.miapp.ca/GTFS_RT/Vehicle/VehiclePositions.pb",
        "tu_url": "https://www.miapp.ca/GTFS_RT/TripUpdate/TripUpdates.pb",
        "requires_key": False,
        "description": "MiWay GTFS-RT feed for Mississauga, ON.",
    },
    "milwaukee": {
        "id": "milwaukee",
        "name": "MCTS",
        "agency": "Milwaukee County Transit System",
        "city": "Milwaukee, WI",
        "region": "Milwaukee Metropolitan Area, Wisconsin",
        "state": "Wisconsin",
        "country": "USA",
        "vp_url": "https://realtime.ridemcts.com/gtfsrt/vehicles",
        "tu_url": "https://realtime.ridemcts.com/gtfsrt/trips",
        "requires_key": False,
        "description": "Milwaukee County Transit System GTFS-RT feed for Milwaukee, WI.",
    },
    "nashville": {
        "id": "nashville",
        "name": "WeGo",
        "agency": "WeGo Public Transit",
        "city": "Nashville, TN",
        "region": "Nashville Metropolitan Area, Tennessee",
        "state": "Tennessee",
        "country": "USA",
        "vp_url": "http://transitdata.nashvillemta.org/TMGTFSRealTimeWebService/vehicle/vehiclepositions.pb",
        "tu_url": "http://transitdata.nashvillemta.org/TMGTFSRealTimeWebService/tripupdate/tripupdates.pb",
        "requires_key": False,
        "description": "WeGo Public Transit GTFS-RT feed for Nashville, TN.",
    },
    "providence": {
        "id": "providence",
        "name": "RIPTA",
        "agency": "Rhode Island Public Transit Authority",
        "city": "Providence, RI",
        "region": "Rhode Island",
        "state": "Rhode Island",
        "country": "USA",
        "vp_url": "http://realtime.ripta.com:81/api/vehiclepositions?format=gtfs.proto",
        "tu_url": "http://realtime.ripta.com:81/api/tripupdates?format=gtfs.proto",
        "requires_key": False,
        "description": "Rhode Island Public Transit Authority GTFS-RT feed for Providence, RI.",
    },
    "louisville": {
        "id": "louisville",
        "name": "TARC",
        "agency": "Transit Authority of River City",
        "city": "Louisville, KY",
        "region": "Louisville Metropolitan Area, Kentucky",
        "state": "Kentucky",
        "country": "USA",
        "vp_url": "https://tarc.rideralerts.com/InfoPoint/GTFS-realtime.ashx?Type=VehiclePosition",
        "tu_url": "https://tarc.rideralerts.com/InfoPoint/GTFS-Realtime.ashx?Type=TripUpdate",
        "requires_key": False,
        "description": "Transit Authority of River City GTFS-RT feed for Louisville, KY.",
    },
    "york": {
        "id": "york",
        "name": "YRT",
        "agency": "York Region Transit",
        "city": "York Region, ON",
        "region": "Regional Municipality of York, Ontario",
        "state": "Ontario",
        "country": "Canada",
        "vp_url": "http://rtu.york.ca/gtfsrealtime/VehiclePositions",
        "tu_url": "http://rtu.york.ca/gtfsrealtime/TripUpdates",
        "requires_key": False,
        "description": "York Region Transit GTFS-RT feed for York Region, ON.",
    },
    "barrie": {
        "id": "barrie",
        "name": "Barrie Transit",
        "agency": "Barrie Transit",
        "city": "Barrie, ON",
        "region": "City of Barrie, Ontario",
        "state": "Ontario",
        "country": "Canada",
        "vp_url": "http://www.myridebarrie.ca/gtfs/GTFS_VehiclePositions.pb",
        "tu_url": "http://www.myridebarrie.ca/gtfs/GTFS_TripUpdates.pb",
        "requires_key": False,
        "description": "Barrie Transit GTFS-RT feed for Barrie, ON.",
    },
    "knoxville": {
        "id": "knoxville",
        "name": "KAT",
        "agency": "Knoxville Area Transit",
        "city": "Knoxville, TN",
        "region": "Knoxville Metropolitan Area, Tennessee",
        "state": "Tennessee",
        "country": "USA",
        "vp_url": "https://knoxville.syncromatics.com/gtfs-rt/vehiclepositions",
        "tu_url": "https://knoxville.syncromatics.com/gtfs-rt/tripupdates",
        "requires_key": False,
        "description": "Knoxville Area Transit GTFS-RT feed for Knoxville, TN.",
    },
}

PRESET_ALIASES = {
    "minneapolis": "twin-cities",
    "mpls": "twin-cities",
    "st-paul": "twin-cities",
    "stpaul": "twin-cities",
    "msp": "twin-cities",
    "metro-transit": "twin-cities",
    "sf": "sf",
    "sfmta": "sf",
    "muni": "sf",
    "san-francisco": "sf",
    "sanfrancisco": "sf",
    "cta": "chicago",
    "chi": "chicago",
    "chicago-transit": "chicago",
    "mbta": "boston",
    "mta": "nyc",
    "new-york": "nyc",
    "new-york-city": "nyc",
    "nyct": "nyc",
    "septa": "philly",
    "philadelphia": "philly",
    "wmata": "dc",
    "washington": "dc",
    "washington-dc": "dc",
    "lametro": "la",
    "los-angeles": "la",
    "la-metro": "la",
    "sound-transit": "seattle",
    "soundtransit": "seattle",
    "kcm": "seattle",
    "king-county-metro": "seattle",
    "rtd": "denver",
    "trimet": "portland",
    "pdx": "portland",
    "marta": "atlanta",
    "atl": "atlanta",
    "ttc": "toronto",
    "gta": "toronto",
}


def get_preset(name: str):
    """Resolves an agency or city name to a preset dict, or None if not found."""
    key = str(name).lower().strip().replace(" ", "-").replace("_", "-")
    target_id = PRESET_ALIASES.get(key, key)
    return AGENCY_PRESETS.get(target_id)

