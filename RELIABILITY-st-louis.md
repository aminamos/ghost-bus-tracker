# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-05T07:00:20.171000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`69.57%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `42` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `28` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+57.4s` (`+1.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+60.0s` (`+1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 16 | 38.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 6 | 14.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 2.4% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 14 | 33.3% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-120.0s` |
| **Route 19972** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.5 min` |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+6.5 min` |
| **Route 19979** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-30.0s` |
| **Route 19986** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 19991** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route UNKNOWN** | 14 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20005** | `+6.5 min (+390.0s)` | `+12.0 min (+720s)` | 2 | `50.0%` |
| **Route 19973** | `+5.0 min (+300.0s)` | `+5.0 min (+300s)` | 1 | `100.0%` |
| **Route 19953** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19972** | `+2.5 min (+150.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 19971** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19978** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19994** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19974** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19957** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19992** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20005** | ~1.0m | ~1.0m | **`+0.3 min`** | `0.0 / 100` |
| **Route 19972** | ~4.0m | ~4.0m | **`+0.0 min`** | `62.5 / 100` |
| **Route 19991** | ~11.0m | ~11.0m | **`+0.0 min`** | `86.4 / 100` |
| **Route 19979** | ~20.0m | ~20.0m | **`+0.0 min`** | `92.5 / 100` |
| **Route 19948** | ~22.0m | ~22.0m | **`+0.0 min`** | `95.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:20` | `0.0%` | `69.57%` | 42 | 28 | `+57.4s` |
| `2026-12-05 06:30:20` | `0.0%` | `79.17%` | 73 | 58 | `+67.5s` |
| `2026-12-05 06:00:18` | `0.0%` | `71.88%` | 87 | 72 | `+60.9s` |
| `2026-12-05 05:30:20` | `0.0%` | `82.89%` | 78 | 76 | `+91.6s` |
| `2026-12-05 05:00:32` | `0.0%` | `83.75%` | 80 | 80 | `+93.8s` |
| `2026-12-05 04:30:17` | `1.14%` | `84.81%` | 88 | 84 | `+154.2s` |
| `2026-12-05 04:00:20` | `0.0%` | `79.22%` | 89 | 89 | `+122.3s` |
| `2026-12-05 03:30:18` | `0.0%` | `80.6%` | 86 | 86 | `+171.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:20.171000+00:00`.*
