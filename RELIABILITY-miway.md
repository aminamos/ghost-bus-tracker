# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-30T07:00:24.892000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`98.33%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `777` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `12` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `764` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+17.0s` (`+0.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+17.0s` (`+0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 1 | 0.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 764 | 98.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 2** | 152 | 0 | 152 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 35** | 80 | 0 | 80 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 101** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 57 | 0 | 57 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 23** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 6** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 135** | 28 | 0 | 28 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10** | 16 | 0 | 16 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 20** | 15 | 0 | 15 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | `+0.3 min (+17.0s)` | `+0.3 min (+17s)` | 3 | `100.0%` |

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
| `30800431` | Route 35 | `22:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800408` | Route 35 | `19:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800410` | Route 35 | `22:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800409` | Route 35 | `24:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800446` | Route 35 | `09:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800421` | Route 35 | `11:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800428` | Route 35 | `14:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800420` | Route 35 | `14:32:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800472` | Route 35 | `08:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800433` | Route 35 | `20:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800405` | Route 35 | `13:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800407` | Route 35 | `16:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800491` | Route 35 | `06:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800506` | Route 35 | `05:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800461` | Route 35 | `08:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-30 07:00:24` | `98.33%` | `100.0%` | 777 | 12 | `+17.0s` |
| `2026-11-30 06:30:18` | `97.83%` | `100.0%` | 783 | 17 | `+8.0s` |
| `2026-11-30 06:00:17` | `96.48%` | `100.0%` | 795 | 28 | `+87.3s` |
| `2026-11-30 05:30:17` | `6.67%` | `50.0%` | 45 | 42 | `-16.2s` |
| `2026-11-30 05:00:17` | `9.68%` | `75.0%` | 62 | 56 | `+7.6s` |
| `2026-11-30 04:30:20` | `13.33%` | `60.0%` | 75 | 64 | `-50.6s` |
| `2026-11-30 04:00:20` | `15.96%` | `58.33%` | 94 | 78 | `-9.3s` |
| `2026-11-30 03:30:18` | `18.26%` | `46.15%` | 115 | 93 | `-55.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-30T07:00:24.892000+00:00`.*
