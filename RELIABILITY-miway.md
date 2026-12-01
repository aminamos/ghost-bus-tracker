# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-01T07:00:17.836000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`91.61%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`85.71%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `739` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `53` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `677` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-26.6s` (`-0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 12 | 1.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 2 | 0.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 677 | 91.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 57 | 0 | 57 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 90** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 135** | 28 | 0 | 28 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 119 | 2 | 116 | **`97.48%`** | `100.0%` | `-16.0s` |
| **Route 6** | 47 | 1 | 45 | **`95.74%`** | `100.0%` | `+0.2 min` |
| **Route 35** | 83 | 3 | 79 | **`95.18%`** | `50.0%` | `-103.0s` |
| **Route 23** | 52 | 2 | 49 | **`94.23%`** | `100.0%` | `-8.5s` |
| **Route 1** | 89 | 4 | 83 | **`93.26%`** | `75.0%` | `-26.2s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 6** | `+0.2 min (+11.0s)` | `+0.4 min (+22s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 35** | ~15.0m | ~15.0m | **`+0.0 min`** | `88.6 / 100` |
| **Route 1** | ~15.0m | ~15.0m | **`+0.0 min`** | `96.0 / 100` |
| **Route 23** | ~25.0m | ~25.0m | **`+0.0 min`** | `99.4 / 100` |
| **Route 6** | ~28.0m | ~28.0m | **`+0.0 min`** | `99.3 / 100` |
| **Route 2** | ~10.0m | ~10.0m | **`+0.0 min`** | `97.3 / 100` |
| **Route 17** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30801167` | Route 135 | `15:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801045` | Route 103 | `24:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801056` | Route 103 | `19:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801059` | Route 103 | `21:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801068` | Route 103 | `09:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801052` | Route 103 | `11:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801054` | Route 103 | `15:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801055` | Route 103 | `23:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801058` | Route 103 | `25:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801071` | Route 103 | `07:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801097` | Route 103 | `20:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801044` | Route 103 | `22:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801099` | Route 103 | `18:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801072` | Route 103 | `07:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801082` | Route 103 | `09:59:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-01 07:00:17` | `91.61%` | `85.71%` | 739 | 53 | `-26.6s` |
| `2026-12-01 06:30:18` | `88.43%` | `85.71%` | 769 | 78 | `-32.6s` |
| `2026-12-01 06:00:20` | `86.58%` | `80.77%` | 790 | 91 | `-29.4s` |
| `2026-12-01 05:30:30` | `15.13%` | `64.29%` | 119 | 99 | `+8.6s` |
| `2026-12-01 05:00:17` | `15.86%` | `63.16%` | 145 | 118 | `-60.4s` |
| `2026-12-01 04:30:28` | `21.25%` | `25.0%` | 160 | 125 | `-107.0s` |
| `2026-12-01 04:00:30` | `21.86%` | `36.84%` | 183 | 139 | `-74.6s` |
| `2026-12-01 03:30:24` | `24.27%` | `53.85%` | 206 | 152 | `-52.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-01T07:00:17.836000+00:00`.*
