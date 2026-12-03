# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-03T07:00:26.324000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`85.71%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `47` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `33` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+49.3s` (`+0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+60.0s` (`+1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 24 | 51.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 6.4% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 2.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 14 | 29.8% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-150.0s` |
| **Route 19962** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 19978** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |
| **Route 19972** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+4.0 min` |
| **Route 19974** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 19979** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 19991** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.5 min` |
| **Route 19986** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route UNKNOWN** | 14 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19972** | `+4.0 min (+240.0s)` | `+9.0 min (+540s)` | 2 | `50.0%` |
| **Route 19978** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 19952** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19974** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 19970** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19957** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19971** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19994** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19991** | `+1.5 min (+90.0s)` | `+2.0 min (+120s)` | 2 | `100.0%` |
| **Route 19976** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19972** | ~4.0m | ~4.0m | **`+0.1 min`** | `0.0 / 100` |
| **Route 20005** | ~1.0m | ~1.0m | **`+0.0 min`** | `0.0 / 100` |
| **Route 19986** | ~17.5m | ~17.5m | **`+0.0 min`** | `91.4 / 100` |
| **Route 19948** | ~22.0m | ~22.0m | **`+0.0 min`** | `93.2 / 100` |
| **Route 19979** | ~20.0m | ~20.0m | **`+0.0 min`** | `95.0 / 100` |
| **Route 19991** | ~11.0m | ~11.0m | **`+0.0 min`** | `95.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-03 07:00:26` | `0.0%` | `85.71%` | 47 | 33 | `+49.3s` |
| `2026-12-03 06:30:18` | `0.0%` | `76.6%` | 73 | 59 | `+75.3s` |
| `2026-12-03 06:00:17` | `0.0%` | `85.25%` | 86 | 71 | `+95.4s` |
| `2026-12-03 05:30:20` | `0.0%` | `83.87%` | 75 | 75 | `+90.0s` |
| `2026-12-03 05:00:20` | `0.0%` | `79.71%` | 82 | 82 | `+160.9s` |
| `2026-12-03 04:30:21` | `0.0%` | `82.28%` | 79 | 79 | `+170.9s` |
| `2026-12-03 04:00:18` | `0.0%` | `76.14%` | 95 | 90 | `+111.8s` |
| `2026-12-03 03:30:20` | `0.0%` | `86.67%` | 86 | 86 | `+120.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T07:00:26.324000+00:00`.*
