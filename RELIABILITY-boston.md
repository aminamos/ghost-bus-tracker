# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-05T07:00:17.803000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`77.86%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `271` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `88` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `211` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 211 | 77.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 96** | 42 | 0 | 42 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 101** | 42 | 0 | 42 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 112** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 211** | 25 | 0 | 25 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 95** | 20 | 0 | 20 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 94** | 19 | 0 | 19 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 441** | 14 | 0 | 14 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 430** | 14 | 0 | 14 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 66** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 28** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |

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
| `78850499` | Route 211 | `06:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064718` | Route 96 | `15:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064708` | Route 96 | `13:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064725` | Route 96 | `17:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78532910` | Route 441 | `14:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064714` | Route 96 | `14:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064627` | Route 112 | `08:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064743` | Route 96 | `21:33:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064818` | Route 101 | `18:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78063344` | Route 94 | `16:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064634` | Route 112 | `12:19:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064168` | Route 95 | `06:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064840` | Route 101 | `23:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064794` | Route 101 | `12:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78063343` | Route 94 | `24:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:17` | `77.86%` | `0.0%` | 271 | 88 | `+0.0s` |
| `2026-12-05 06:30:17` | `56.91%` | `0.0%` | 376 | 153 | `+0.0s` |
| `2026-12-05 06:00:17` | `40.11%` | `0.0%` | 526 | 235 | `+0.0s` |
| `2026-12-05 05:30:17` | `28.61%` | `0.0%` | 713 | 300 | `+0.0s` |
| `2026-12-05 05:00:18` | `24.85%` | `0.0%` | 825 | 317 | `+0.0s` |
| `2026-12-05 04:30:17` | `23.4%` | `0.0%` | 889 | 334 | `+0.0s` |
| `2026-12-05 04:00:17` | `23.7%` | `0.0%` | 924 | 357 | `+0.0s` |
| `2026-12-05 03:30:18` | `26.32%` | `0.0%` | 969 | 381 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:17.803000+00:00`.*
