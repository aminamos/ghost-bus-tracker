# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Metropolitan Transportation Authority** in **Austin, TX** (Austin–Round Rock Metropolitan Area, Texas).
> **Transit System:** CapMetro | **Location:** Austin, TX | **Status:** ⚪ **NO DATA (NO SCHEDULED TRIPS IN FEED)** | **Last Scan:** `2026-12-14T07:00:23.435000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`N/A`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1928` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `89` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `N/A` (`N/A`) | Average delay across all active tracked runs |
| **Median Delay** | `N/A` (`N/A`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 145 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 7** | 130 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 10** | 89 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 18** | 37 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 1** | 76 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 300** | 130 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 30** | 63 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 3** | 73 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 333** | 65 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 803** | 92 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| *No routes reported delay data in current snapshot* | - | - | - | - |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| *Insufficient route frequency data in current snapshot* | - | - | - | - |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:00:23` | `N/A` | `N/A` | 1928 | 89 | `N/A` |
| `2026-12-14 06:30:42` | `0.0%` | `0.0%` | 1928 | 119 | `-69.0s` |
| `2026-12-14 06:00:22` | `0.0%` | `25.0%` | 1930 | 142 | `-156.2s` |
| `2026-12-14 05:30:20` | `0.0%` | `50.0%` | 1942 | 163 | `-77.4s` |
| `2026-12-14 05:00:35` | `0.0%` | `54.29%` | 1964 | 183 | `-36.0s` |
| `2026-12-14 04:30:37` | `0.0%` | `63.79%` | 1995 | 180 | `+18.8s` |
| `2026-12-14 04:00:19` | `0.0%` | `65.52%` | 2035 | 183 | `+26.6s` |
| `2026-12-14 03:30:22` | `0.0%` | `70.94%` | 2070 | 203 | `+28.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:00:23.435000+00:00`.*
