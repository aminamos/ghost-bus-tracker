# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-09T07:00:17.783000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`88.99%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`87.5%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `536` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `53` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `477` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-24.6s` (`-0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-1.5s` (`-0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 7 | 1.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 0.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 477 | 89.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 57 | 0 | 57 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 119 | 2 | 116 | **`97.48%`** | `100.0%` | `-18.0s` |
| **Route 23** | 52 | 2 | 49 | **`94.23%`** | `50.0%` | `-49.0s` |
| **Route 17** | 76 | 3 | 71 | **`93.42%`** | `100.0%` | `-1.5s` |
| **Route 1** | 89 | 4 | 83 | **`93.26%`** | `100.0%` | `-30.0s` |
| **Route 6** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 31** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 61** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| *All active tracked routes currently operating within nominal bounds* | - | - | - | - |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | ~15.0m | ~15.0m | **`+0.0 min`** | `96.7 / 100` |
| **Route 23** | ~25.0m | ~25.0m | **`+0.0 min`** | `96.7 / 100` |
| **Route 2** | ~10.0m | ~10.0m | **`+0.0 min`** | `97.0 / 100` |
| **Route 17** | ~20.0m | ~20.0m | **`+0.0 min`** | `99.9 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30800280` | Route 23 | `26:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801055` | Route 103 | `23:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801058` | Route 103 | `25:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30730458` | Route 23 | `14:54:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800295` | Route 23 | `21:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800290` | Route 23 | `22:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800282` | Route 23 | `25:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800280` | Route 23 | `26:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800305` | Route 23 | `17:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800301` | Route 23 | `19:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800283` | Route 23 | `23:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800317` | Route 23 | `12:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800313` | Route 23 | `14:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800309` | Route 23 | `16:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800289` | Route 23 | `23:16:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-09 07:00:17` | `88.99%` | `87.5%` | 536 | 53 | `-24.6s` |
| `2026-12-09 06:30:18` | `84.96%` | `78.57%` | 565 | 78 | `-25.7s` |
| `2026-12-09 06:00:17` | `82.53%` | `73.68%` | 584 | 91 | `+7.6s` |
| `2026-12-09 05:30:18` | `13.16%` | `62.5%` | 114 | 98 | `-30.9s` |
| `2026-12-09 05:00:17` | `14.81%` | `66.67%` | 135 | 115 | `-39.0s` |
| `2026-12-09 04:30:20` | `17.65%` | `40.0%` | 153 | 126 | `-54.3s` |
| `2026-12-09 04:00:19` | `19.3%` | `50.0%` | 171 | 137 | `-64.7s` |
| `2026-12-09 03:30:20` | `20.21%` | `64.71%` | 193 | 151 | `-21.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:17.783000+00:00`.*
