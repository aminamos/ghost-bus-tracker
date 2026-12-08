# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-08T07:00:20.561000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`88.99%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`87.5%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `536` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `53` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `477` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-6.5s` (`-0.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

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
| **Route 2** | 119 | 2 | 116 | **`97.48%`** | `100.0%` | `+0.8 min` |
| **Route 23** | 52 | 2 | 49 | **`94.23%`** | `100.0%` | `-14.5s` |
| **Route 17** | 76 | 3 | 71 | **`93.42%`** | `100.0%` | `-23.5s` |
| **Route 1** | 89 | 4 | 83 | **`93.26%`** | `50.0%` | `-33.0s` |
| **Route 31** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 6** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 42** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | `+0.8 min (+45.0s)` | `+1.5 min (+90s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | ~10.0m | ~10.0m | **`+0.0 min`** | `92.5 / 100` |
| **Route 1** | ~15.0m | ~15.0m | **`+0.0 min`** | `96.3 / 100` |
| **Route 17** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.0 / 100` |
| **Route 23** | ~25.0m | ~25.0m | **`+0.0 min`** | `99.0 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30730432` | Route 8 | `14:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729798` | Route 8 | `20:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729793` | Route 8 | `17:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729800` | Route 8 | `22:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729802` | Route 8 | `23:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729781` | Route 8 | `10:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729784` | Route 8 | `11:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729778` | Route 8 | `08:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729791` | Route 8 | `16:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729786` | Route 8 | `13:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729785` | Route 8 | `12:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729796` | Route 8 | `19:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729794` | Route 8 | `18:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729787` | Route 8 | `13:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729790` | Route 8 | `15:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 07:00:20` | `88.99%` | `87.5%` | 536 | 53 | `-6.5s` |
| `2026-12-08 06:30:24` | `84.96%` | `57.14%` | 565 | 78 | `-59.7s` |
| `2026-12-08 06:00:18` | `82.68%` | `78.95%` | 583 | 90 | `-34.1s` |
| `2026-12-08 05:30:23` | `12.17%` | `80.0%` | 115 | 99 | `-12.8s` |
| `2026-12-08 05:00:26` | `13.67%` | `72.73%` | 139 | 118 | `-44.6s` |
| `2026-12-08 04:30:31` | `17.65%` | `18.18%` | 153 | 128 | `-89.6s` |
| `2026-12-08 04:00:17` | `19.41%` | `50.0%` | 170 | 137 | `-44.4s` |
| `2026-12-08 03:30:20` | `21.43%` | `50.0%` | 196 | 153 | `+34.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:20.561000+00:00`.*
