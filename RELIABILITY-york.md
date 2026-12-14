# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-14T07:01:05.229000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`85.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `20` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `13` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+102.8s` (`+1.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 17 | 85.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 5.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 10.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 77** | 5 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.8 min` |
| **Route 9899** | 5 | 3 | 0 | **`0.0%`** | `80.0%` | `+3.6 min` |
| **Route 107** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 20** | 5 | 4 | 0 | **`0.0%`** | `80.0%` | `+1.8 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+3.6 min (+218.8s)` | `+14.8 min (+885s)` | 3 | `80.0%` |
| **Route 20** | `+1.8 min (+109.0s)` | `+5.1 min (+306s)` | 4 | `80.0%` |
| **Route 107** | `+1.3 min (+78.8s)` | `+2.5 min (+153s)` | 2 | `100.0%` |
| **Route 77** | `+0.8 min (+46.8s)` | `+3.0 min (+181s)` | 3 | `100.0%` |
| **Route 60301** | `-2.2 min (-131.0s)` | `-2.2 min (-131s)` | 1 | `0.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | ~23.0m | ~23.0m | **`+0.0 min`** | `74.7 / 100` |
| **Route 20** | ~23.0m | ~23.0m | **`+0.0 min`** | `90.2 / 100` |
| **Route 107** | ~10.0m | ~10.0m | **`+0.0 min`** | `91.0 / 100` |
| **Route 77** | ~20.0m | ~20.0m | **`+0.0 min`** | `94.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:01:05` | `0.0%` | `85.0%` | 20 | 13 | `+102.8s` |
| `2026-12-14 06:31:22` | `4.0%` | `91.67%` | 25 | 14 | `+53.0s` |
| `2026-12-14 06:01:05` | `0.0%` | `80.56%` | 36 | 22 | `+46.7s` |
| `2026-12-14 05:30:41` | `3.92%` | `85.71%` | 51 | 33 | `+59.4s` |
| `2026-12-14 05:01:19` | `3.12%` | `83.87%` | 64 | 38 | `+57.6s` |
| `2026-12-14 04:31:19` | `3.8%` | `86.84%` | 79 | 41 | `+50.6s` |
| `2026-12-14 04:00:35` | `3.49%` | `89.16%` | 86 | 45 | `+53.6s` |
| `2026-12-14 03:31:07` | `3.26%` | `82.02%` | 92 | 50 | `+72.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:01:05.229000+00:00`.*
