# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-07T07:00:18.469000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`75.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `20` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `13` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+112.4s` (`+1.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 15 | 75.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 5.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 20.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 5 | 4 | 0 | **`0.0%`** | `80.0%` | `+1.6 min` |
| **Route 9899** | 5 | 3 | 0 | **`0.0%`** | `40.0%` | `+4.6 min` |
| **Route 107** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.4 min` |
| **Route 77** | 5 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.6 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+4.6 min (+274.8s)` | `+9.5 min (+571s)` | 3 | `40.0%` |
| **Route 20** | `+1.6 min (+95.6s)` | `+5.3 min (+317s)` | 4 | `80.0%` |
| **Route 107** | `+1.4 min (+82.5s)` | `+4.0 min (+238s)` | 2 | `100.0%` |
| **Route 77** | `+0.6 min (+36.6s)` | `+3.2 min (+191s)` | 3 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | ~23.0m | ~23.0m | **`+0.0 min`** | `82.9 / 100` |
| **Route 107** | ~10.0m | ~10.0m | **`+0.0 min`** | `84.7 / 100` |
| **Route 20** | ~23.0m | ~23.0m | **`+0.0 min`** | `90.8 / 100` |
| **Route 77** | ~20.0m | ~20.0m | **`+0.0 min`** | `93.6 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-07 07:00:18` | `0.0%` | `75.0%` | 20 | 13 | `+112.4s` |
| `2026-12-07 06:30:25` | `16.0%` | `85.71%` | 25 | 14 | `+77.8s` |
| `2026-12-07 06:00:20` | `5.56%` | `82.35%` | 36 | 22 | `+15.3s` |
| `2026-12-07 05:30:17` | `1.96%` | `90.0%` | 51 | 34 | `+51.1s` |
| `2026-12-07 05:00:25` | `1.56%` | `90.48%` | 64 | 39 | `+31.1s` |
| `2026-12-07 04:30:20` | `3.8%` | `85.53%` | 79 | 41 | `+48.5s` |
| `2026-12-07 04:00:18` | `3.49%` | `91.57%` | 86 | 45 | `+43.9s` |
| `2026-12-07 03:30:17` | `1.09%` | `89.01%` | 92 | 50 | `+45.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-07T07:00:18.469000+00:00`.*
