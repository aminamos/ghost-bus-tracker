# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** ⚪ **NO DATA (NO SCHEDULED TRIPS IN FEED)** | **Last Scan:** `2026-12-23T07:00:21.602000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`N/A`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `290` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-13.5s` (`-0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 234 | 80.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 72** | 30 | 0 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 10C** | 46 | 0 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 10B** | 39 | 0 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 56** | 36 | 0 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 9A** | 64 | 0 | 0 | **`0.0%`** | `100.0%` | `-40.5s` |
| **Route 135** | 7 | 0 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 24** | 29 | 0 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 9B** | 35 | 0 | 0 | **`0.0%`** | `100.0%` | `-26.2s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 72** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 10C** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 10B** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 56** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 135** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 24** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 5** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 6A** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 9B** | `-0.4 min (-26.2s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 9A** | `-0.7 min (-40.5s)` | `-0.5 min (-29s)` | 0 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 72** | ~30.0m | ~30.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 10C** | ~20.0m | ~20.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 10B** | ~20.0m | ~20.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 56** | ~30.0m | ~30.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 135** | ~14.5m | ~14.5m | **`+0.0 min`** | `100.0 / 100` |
| **Route 24** | ~30.0m | ~30.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 9B** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.5 / 100` |
| **Route 9A** | ~15.0m | ~15.0m | **`+0.0 min`** | `99.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:21` | `N/A` | `100.0%` | 290 | 0 | `-13.5s` |
| `2026-12-23 06:30:49` | `N/A` | `100.0%` | 290 | 0 | `-13.5s` |
| `2026-12-23 06:00:21` | `50.0%` | `N/A` | 2 | 1 | `N/A` |
| `2026-12-23 05:30:19` | `16.67%` | `25.0%` | 6 | 5 | `+291.5s` |
| `2026-12-23 05:00:48` | `11.11%` | `40.91%` | 29 | 21 | `-53.8s` |
| `2026-12-23 04:30:19` | `7.94%` | `74.51%` | 64 | 45 | `-19.7s` |
| `2026-12-23 04:00:34` | `3.85%` | `72.45%` | 104 | 61 | `+67.5s` |
| `2026-12-23 03:30:20` | `7.03%` | `82.35%` | 129 | 67 | `+17.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:21.602000+00:00`.*
