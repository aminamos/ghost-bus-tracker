# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-09T07:00:18.505000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`80.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `42` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `28` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+19.2s` (`+0.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+60.0s` (`+1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 20 | 47.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 5 | 11.9% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 14 | 33.3% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-120.0s` |
| **Route 19974** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |
| **Route 19972** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19979** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |
| **Route 19986** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.0s` |
| **Route 19991** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route UNKNOWN** | 14 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19970** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 1 | `100.0%` |
| **Route 19974** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 19979** | `+3.0 min (+180.0s)` | `+5.0 min (+300s)` | 2 | `100.0%` |
| **Route 19956** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19951** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19971** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19992** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19978** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19991** | `+1.0 min (+60.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 19987** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20005** | ~1.0m | ~1.0m | **`+0.0 min`** | `0.0 / 100` |
| **Route 19991** | ~11.0m | ~11.0m | **`+0.0 min`** | `81.8 / 100` |
| **Route 19979** | ~20.0m | ~20.0m | **`+0.0 min`** | `90.0 / 100` |
| **Route 19948** | ~22.0m | ~22.0m | **`+0.0 min`** | `95.5 / 100` |
| **Route 19986** | ~30.0m | ~30.0m | **`+0.0 min`** | `100.0 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-09 07:00:18` | `0.0%` | `80.0%` | 42 | 28 | `+19.2s` |
| `2026-12-09 06:30:18` | `0.0%` | `80.0%` | 69 | 54 | `+53.3s` |
| `2026-12-09 06:00:17` | `0.0%` | `68.33%` | 91 | 70 | `+50.0s` |
| `2026-12-09 05:30:18` | `0.0%` | `81.48%` | 80 | 75 | `+75.6s` |
| `2026-12-09 05:00:17` | `0.0%` | `80.0%` | 90 | 79 | `+85.8s` |
| `2026-12-09 04:30:20` | `0.0%` | `84.06%` | 93 | 80 | `+122.6s` |
| `2026-12-09 04:00:20` | `0.0%` | `76.92%` | 101 | 90 | `+120.8s` |
| `2026-12-09 03:30:20` | `0.0%` | `79.41%` | 93 | 82 | `+101.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:18.505000+00:00`.*
