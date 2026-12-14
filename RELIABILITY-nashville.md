# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **WeGo Public Transit** in **Nashville, TN** (Nashville Metropolitan Area, Tennessee).
> **Transit System:** WeGo | **Location:** Nashville, TN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-14T05:30:40.317000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`75.76%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `66` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `75` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+91.8s` (`+1.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+31.5s` (`+0.5 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 50 | 75.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 8 | 12.1% |
| 🟡 **Minor Delay** | +5m to +15m late | 8 | 12.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 14** | 4 | 3 | 0 | **`0.0%`** | `75.0%` | `+2.8 min` |
| **Route 22** | 3 | 2 | 0 | **`0.0%`** | `33.33%` | `-11.7s` |
| **Route 7** | 4 | 2 | 0 | **`0.0%`** | `75.0%` | `-1.8s` |
| **Route 4** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+9.8 min` |
| **Route 34** | 3 | 2 | 0 | **`0.0%`** | `66.67%` | `-49.7s` |
| **Route 55** | 8 | 4 | 0 | **`0.0%`** | `75.0%` | `+3.3 min` |
| **Route 3** | 6 | 3 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 52** | 8 | 4 | 0 | **`0.0%`** | `75.0%` | `+0.7 min` |
| **Route 50** | 6 | 3 | 0 | **`0.0%`** | `83.33%` | `-0.7s` |
| **Route 23** | 6 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 4** | `+9.8 min (+585.5s)` | `+10.6 min (+638s)` | 1 | `0.0%` |
| **Route 17** | `+5.5 min (+333.0s)` | `+5.5 min (+333s)` | 1 | `0.0%` |
| **Route 19** | `+3.5 min (+211.0s)` | `+3.5 min (+211s)` | 1 | `100.0%` |
| **Route 55** | `+3.3 min (+199.4s)` | `+10.7 min (+640s)` | 4 | `75.0%` |
| **Route 14** | `+2.8 min (+166.8s)` | `+7.3 min (+436s)` | 3 | `75.0%` |
| **Route 6** | `+2.6 min (+159.0s)` | `+2.6 min (+159s)` | 1 | `100.0%` |
| **Route 56** | `+2.4 min (+146.8s)` | `+7.3 min (+440s)` | 3 | `83.33%` |
| **Route 8** | `+2.0 min (+122.0s)` | `+2.0 min (+122s)` | 1 | `100.0%` |
| **Route 18** | `+2.0 min (+120.7s)` | `+4.5 min (+269s)` | 2 | `66.67%` |
| **Route 3** | `+1.3 min (+76.5s)` | `+4.5 min (+269s)` | 3 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 55** | ~30.0m | ~30.0m | **`+0.0 min`** | `83.4 / 100` |
| **Route 22** | ~30.0m | ~30.0m | **`+0.0 min`** | `86.2 / 100` |
| **Route 18** | ~40.0m | ~40.0m | **`+0.0 min`** | `91.4 / 100` |
| **Route 56** | ~30.0m | ~30.0m | **`+0.0 min`** | `91.5 / 100` |
| **Route 14** | ~60.0m | ~60.0m | **`+0.0 min`** | `94.5 / 100` |
| **Route 52** | ~30.0m | ~30.0m | **`+0.0 min`** | `92.1 / 100` |
| **Route 7** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.4 / 100` |
| **Route 50** | ~30.5m | ~30.5m | **`+0.0 min`** | `94.3 / 100` |
| **Route 3** | ~45.0m | ~45.0m | **`+0.0 min`** | `95.7 / 100` |
| **Route 55** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 05:30:40` | `0.0%` | `75.76%` | 66 | 75 | `+91.8s` |
| `2026-12-14 04:00:35` | `0.94%` | `N/A` | 106 | 78 | `N/A` |
| `2026-12-14 03:00:40` | `0.85%` | `N/A` | 117 | 85 | `N/A` |
| `2026-12-14 02:30:40` | `0.8%` | `N/A` | 126 | 86 | `N/A` |
| `2026-12-14 01:30:36` | `0.0%` | `N/A` | 130 | 87 | `N/A` |
| `2026-12-14 00:00:39` | `0.68%` | `N/A` | 146 | 100 | `N/A` |
| `2026-12-13 22:00:38` | `0.0%` | `N/A` | 164 | 108 | `N/A` |
| `2026-12-13 21:30:35` | `0.0%` | `N/A` | 166 | 111 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T05:30:40.317000+00:00`.*
