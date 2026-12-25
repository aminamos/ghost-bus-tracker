# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** ⚪ **NO DATA (NO SCHEDULED TRIPS IN FEED)** | **Last Scan:** `2026-12-25T07:00:40.789000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`N/A`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`82.61%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `47` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `28` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-15.7s` (`-0.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-60.0s` (`-1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 19 | 40.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 4 | 8.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 19 | 40.4% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19953** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-120.0s` |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19972** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19979** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 19986** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 19991** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route UNKNOWN** | 19 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19971** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19987** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19978** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19953** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 2 | `100.0%` |
| **Route 19976** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19981** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19944** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19991** | `+0.5 min (+30.0s)` | `+2.0 min (+120s)` | 2 | `100.0%` |
| **Route 19979** | `+0.0 min (+0.0s)` | `+1.0 min (+60s)` | 2 | `100.0%` |
| **Route 20005** | `-1.0 min (-60.0s)` | `-1.0 min (-60s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19991** | ~11.0m | ~11.0m | **`+0.0 min`** | `86.4 / 100` |
| **Route 19979** | ~20.0m | ~20.0m | **`+0.0 min`** | `95.0 / 100` |
| **Route 20005** | ~1.0m | ~1.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 19972** | ~4.0m | ~4.0m | **`+0.0 min`** | `100.0 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:40` | `N/A` | `82.61%` | 47 | 28 | `-15.7s` |
| `2026-12-25 06:30:34` | `N/A` | `71.15%` | 77 | 58 | `+70.4s` |
| `2026-12-25 06:00:34` | `N/A` | `N/A` | 20 | 0 | `N/A` |
| `2026-12-25 05:30:37` | `0.0%` | `67.27%` | 76 | 70 | `+42.5s` |
| `2026-12-25 05:00:50` | `0.0%` | `77.59%` | 84 | 73 | `+17.6s` |
| `2026-12-25 04:30:34` | `0.0%` | `82.81%` | 88 | 76 | `+61.9s` |
| `2026-12-25 04:00:34` | `0.0%` | `71.64%` | 94 | 86 | `+26.0s` |
| `2026-12-25 03:30:35` | `0.0%` | `81.82%` | 86 | 81 | `+63.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:40.789000+00:00`.*
