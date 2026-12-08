# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-08T07:00:20.782000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`73.68%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `44` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `30` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+44.2s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-60.0s` (`-1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 14 | 31.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 6.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 4.5% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 14 | 31.8% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 19953** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+9.0 min` |
| **Route 19956** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-150.0s` |
| **Route 19979** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19972** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19986** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+4.0 min` |
| **Route 19991** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19987** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+4.5 min` |
| **Route UNKNOWN** | 14 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19953** | `+9.0 min (+540.0s)` | `+9.0 min (+540s)` | 2 | `0.0%` |
| **Route 19987** | `+4.5 min (+270.0s)` | `+7.0 min (+420s)` | 2 | `50.0%` |
| **Route 19986** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 19992** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19981** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19994** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19970** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 20005** | `+0.5 min (+30.0s)` | `+2.0 min (+120s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20005** | ~1.0m | ~1.0m | **`+0.0 min`** | `0.0 / 100` |
| **Route 19987** | ~16.0m | ~16.0m | **`+0.0 min`** | `84.4 / 100` |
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
| `2026-12-08 07:00:20` | `0.0%` | `73.68%` | 44 | 30 | `+44.2s` |
| `2026-12-08 06:30:27` | `0.0%` | `84.09%` | 69 | 51 | `+99.5s` |
| `2026-12-08 06:00:18` | `0.0%` | `0.0%` | 23 | 0 | `+0.0s` |
| `2026-12-08 05:30:23` | `0.0%` | `70.69%` | 79 | 73 | `+60.0s` |
| `2026-12-08 05:00:27` | `0.0%` | `73.77%` | 85 | 77 | `+56.1s` |
| `2026-12-08 04:30:32` | `1.15%` | `77.05%` | 87 | 74 | `+107.2s` |
| `2026-12-08 04:00:17` | `0.99%` | `77.78%` | 101 | 85 | `+58.3s` |
| `2026-12-08 03:30:20` | `0.0%` | `81.16%` | 105 | 85 | `+121.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:20.782000+00:00`.*
