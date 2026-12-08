# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-08T07:00:17.771000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`96.48%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `597` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `47` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `576` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+0.0s` (`+0.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 576 | 96.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 16** | 106 | 0 | 106 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 216** | 73 | 0 | 73 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 211** | 45 | 0 | 45 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 42 | 0 | 42 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 112** | 37 | 0 | 37 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 106** | 34 | 0 | 34 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 99** | 22 | 0 | 22 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 121** | 10 | 0 | 10 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 217** | 9 | 0 | 9 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 441442** | 3 | 0 | 3 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| *Insufficient route frequency data in current snapshot* | - | - | - | - |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `78265818` | Route 111 | `09:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265660` | Route 111 | `06:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265564` | Route 111 | `07:28:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78854268` | Route 211 | `14:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78854313` | Route 216 | `10:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78853986` | Route 217 | `06:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265807` | Route 111 | `23:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78592180` | Route 16 | `19:19:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265843` | Route 111 | `21:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265885` | Route 111 | `07:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78854375` | Route 216 | `15:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266279` | Route 106 | `13:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266272` | Route 106 | `11:22:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265851` | Route 111 | `24:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266943` | Route 112 | `08:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 07:00:17` | `96.48%` | `0.0%` | 597 | 47 | `+0.0s` |
| `2026-12-08 06:30:19` | `84.37%` | `0.0%` | 678 | 121 | `+0.0s` |
| `2026-12-08 06:00:17` | `68.86%` | `0.0%` | 822 | 216 | `+0.0s` |
| `2026-12-08 05:30:18` | `53.69%` | `0.0%` | 1030 | 287 | `+0.0s` |
| `2026-12-08 05:00:19` | `47.58%` | `0.0%` | 1156 | 306 | `+0.0s` |
| `2026-12-08 04:30:18` | `44.93%` | `0.0%` | 1204 | 326 | `+0.0s` |
| `2026-12-08 04:00:17` | `44.52%` | `0.0%` | 1240 | 338 | `+0.0s` |
| `2026-12-08 03:30:18` | `46.95%` | `0.0%` | 1261 | 361 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:17.771000+00:00`.*
