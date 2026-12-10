# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-10T07:00:21.138000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `25` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `15` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+49.5s` (`+0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 25 | 100.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 107** | 6 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.6 min` |
| **Route 9899** | 5 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 77** | 6 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.1 min` |
| **Route 20** | 7 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | `+1.7 min (+103.0s)` | `+1.7 min (+103s)` | 1 | `100.0%` |
| **Route 77** | `+1.1 min (+66.8s)` | `+2.3 min (+139s)` | 4 | `100.0%` |
| **Route 20** | `+0.9 min (+52.7s)` | `+4.2 min (+249s)` | 4 | `100.0%` |
| **Route 107** | `+0.6 min (+37.8s)` | `+2.8 min (+168s)` | 2 | `100.0%` |
| **Route 9899** | `+0.5 min (+27.4s)` | `+2.1 min (+126s)` | 4 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20** | ~11.0m | ~11.0m | **`+0.0 min`** | `86.3 / 100` |
| **Route 107** | ~6.0m | ~6.0m | **`+0.0 min`** | `82.8 / 100` |
| **Route 77** | ~10.0m | ~10.0m | **`+0.0 min`** | `89.2 / 100` |
| **Route 9899** | ~17.5m | ~17.5m | **`+0.0 min`** | `95.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:21` | `0.0%` | `100.0%` | 25 | 15 | `+49.5s` |
| `2026-12-10 06:30:18` | `2.94%` | `90.91%` | 34 | 18 | `+39.7s` |
| `2026-12-10 06:00:18` | `2.22%` | `93.18%` | 45 | 28 | `+67.5s` |
| `2026-12-10 05:30:19` | `4.41%` | `86.15%` | 68 | 46 | `+76.2s` |
| `2026-12-10 05:00:19` | `11.46%` | `89.41%` | 96 | 61 | `+96.0s` |
| `2026-12-10 04:30:21` | `8.73%` | `91.3%` | 126 | 74 | `+49.8s` |
| `2026-12-10 04:00:21` | `3.92%` | `87.76%` | 153 | 86 | `+60.3s` |
| `2026-12-10 03:30:17` | `7.82%` | `90.3%` | 179 | 97 | `+59.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:21.138000+00:00`.*
