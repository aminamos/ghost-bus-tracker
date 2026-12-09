# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-09T07:00:17.433000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`95.36%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `647` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `29` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `617` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 617 | 95.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 7 | 1.1% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 88** | 96 | 0 | 96 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 87** | 95 | 0 | 95 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 106** | 64 | 0 | 64 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 99** | 43 | 0 | 43 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 42 | 0 | 42 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 112** | 37 | 0 | 37 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 211** | 23 | 0 | 23 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 121** | 10 | 0 | 10 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 217** | 9 | 0 | 9 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 111** | 198 | 3 | 195 | **`98.48%`** | `0.0%` | `+0.0s` |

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
| `78853986` | Route 217 | `06:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265807` | Route 111 | `23:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78477303` | Route 88 | `24:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265843` | Route 111 | `21:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78477263` | Route 87 | `11:02:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265885` | Route 111 | `07:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78477286` | Route 87 | `09:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266279` | Route 106 | `13:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78477190` | Route 88 | `09:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266272` | Route 106 | `11:22:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265851` | Route 111 | `24:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266943` | Route 112 | `08:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-09 07:00:17` | `95.36%` | `0.0%` | 647 | 29 | `+0.0s` |
| `2026-12-09 06:30:17` | `83.24%` | `0.0%` | 728 | 90 | `+0.0s` |
| `2026-12-09 06:00:17` | `68.38%` | `0.0%` | 873 | 195 | `+0.0s` |
| `2026-12-09 05:30:17` | `54.1%` | `0.0%` | 1085 | 270 | `+0.0s` |
| `2026-12-09 05:00:17` | `46.32%` | `0.0%` | 1250 | 296 | `+0.0s` |
| `2026-12-09 04:30:17` | `44.64%` | `0.0%` | 1288 | 318 | `+0.0s` |
| `2026-12-09 04:00:18` | `44.1%` | `0.0%` | 1304 | 335 | `+0.0s` |
| `2026-12-09 03:30:18` | `38.42%` | `0.0%` | 1174 | 357 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:17.433000+00:00`.*
