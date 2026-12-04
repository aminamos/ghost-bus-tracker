# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-04T07:00:19.984000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`89.85%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`62.5%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `532` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `49` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `478` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-48.2s` (`-0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-3.0s` (`-0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 5 | 0.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 0.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 478 | 89.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 57 | 0 | 57 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 119 | 2 | 116 | **`97.48%`** | `50.0%` | `-76.0s` |
| **Route 1** | 88 | 3 | 84 | **`95.45%`** | `50.0%` | `-73.0s` |
| **Route 23** | 52 | 2 | 49 | **`94.23%`** | `50.0%` | `-41.0s` |
| **Route 17** | 76 | 3 | 71 | **`93.42%`** | `100.0%` | `-3.0s` |
| **Route 35** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 26** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 51** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| **Route 2** | ~10.0m | ~10.0m | **`+0.0 min`** | `87.3 / 100` |
| **Route 1** | ~15.0m | ~15.0m | **`+0.0 min`** | `91.9 / 100` |
| **Route 23** | ~25.0m | ~25.0m | **`+0.0 min`** | `97.3 / 100` |
| **Route 17** | ~20.0m | ~20.0m | **`+0.0 min`** | `99.8 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30729916` | Route 101 | `08:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729936` | Route 101 | `13:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729910` | Route 101 | `06:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729920` | Route 101 | `09:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729957` | Route 101 | `18:49:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729965` | Route 101 | `21:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729908` | Route 101 | `06:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729959` | Route 101 | `19:26:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729967` | Route 101 | `21:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729926` | Route 101 | `10:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729911` | Route 101 | `07:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729946` | Route 101 | `15:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729941` | Route 101 | `14:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729951` | Route 101 | `17:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729960` | Route 101 | `19:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-04 07:00:19` | `89.85%` | `62.5%` | 532 | 49 | `-48.2s` |
| `2026-12-04 06:30:20` | `84.96%` | `71.43%` | 565 | 78 | `-26.9s` |
| `2026-12-04 06:00:17` | `83.28%` | `76.47%` | 580 | 87 | `-29.1s` |
| `2026-12-04 05:30:20` | `13.04%` | `87.5%` | 115 | 99 | `-8.0s` |
| `2026-12-04 05:00:18` | `13.87%` | `54.55%` | 137 | 117 | `-5.9s` |
| `2026-12-04 04:30:17` | `17.76%` | `80.0%` | 152 | 126 | `+36.7s` |
| `2026-12-04 04:00:17` | `18.6%` | `60.0%` | 172 | 139 | `+18.7s` |
| `2026-12-04 03:30:20` | `21.65%` | `69.23%` | 194 | 152 | `-17.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T07:00:19.984000+00:00`.*
