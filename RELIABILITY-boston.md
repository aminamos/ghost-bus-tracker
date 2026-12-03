# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-03T07:00:17.945000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`95.29%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `616` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `35` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `587` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 587 | 95.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 51 | 0 | 51 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 96** | 44 | 0 | 44 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 112** | 37 | 0 | 37 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 95** | 36 | 0 | 36 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 94** | 30 | 0 | 30 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 217** | 9 | 0 | 9 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 111** | 381 | 3 | 378 | **`99.21%`** | `0.0%` | `+0.0s` |
| **Route 28** | 5 | 3 | 2 | **`40.0%`** | `0.0%` | `+0.0s` |
| **Route Green-E** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route Green-C** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `78267299` | Route 96 | `11:44:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265564` | Route 111 | `07:28:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260688` | Route 101 | `10:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78267077` | Route 101 | `06:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78853986` | Route 217 | `06:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265807` | Route 111 | `23:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265910` | Route 111 | `22:54:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265548` | Route 111 | `05:33:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265843` | Route 111 | `21:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265885` | Route 111 | `07:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260696` | Route 101 | `11:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265851` | Route 111 | `24:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266943` | Route 112 | `08:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-03 07:00:17` | `95.29%` | `0.0%` | 616 | 35 | `+0.0s` |
| `2026-12-03 06:30:17` | `83.55%` | `0.0%` | 699 | 104 | `+0.0s` |
| `2026-12-03 06:00:17` | `67.44%` | `0.0%` | 857 | 201 | `+0.0s` |
| `2026-12-03 05:30:18` | `53.26%` | `0.0%` | 1059 | 272 | `+0.0s` |
| `2026-12-03 05:00:17` | `46.1%` | `0.0%` | 1204 | 300 | `+0.0s` |
| `2026-12-03 04:30:17` | `43.82%` | `0.0%` | 1255 | 318 | `+0.0s` |
| `2026-12-03 04:00:17` | `43.2%` | `0.0%` | 1280 | 338 | `+0.0s` |
| `2026-12-03 03:30:18` | `44.54%` | `0.0%` | 1318 | 365 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T07:00:17.945000+00:00`.*
