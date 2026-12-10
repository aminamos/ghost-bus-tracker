# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-10T07:00:20.564000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`100.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `307` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `307` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 307 | 100.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 9A** | 64 | 0 | 64 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10C** | 46 | 0 | 46 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10B** | 39 | 0 | 39 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 56** | 36 | 0 | 36 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 9B** | 35 | 0 | 35 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 72** | 30 | 0 | 30 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 24** | 29 | 0 | 29 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 25** | 15 | 0 | 15 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 135** | 7 | 0 | 7 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 415** | 6 | 0 | 6 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| `4697135` | Route 56 | `12:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690643` | Route 10B | `05:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702450` | Route 9A | `17:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697158` | Route 56 | `23:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697155` | Route 56 | `22:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690658` | Route 10B | `12:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690951` | Route 10C | `06:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690957` | Route 10C | `08:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690962` | Route 10C | `10:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690662` | Route 10B | `14:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690978` | Route 10C | `16:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690985` | Route 10C | `19:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690650` | Route 10B | `08:33:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690654` | Route 10B | `10:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690966` | Route 10C | `12:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:20` | `100.0%` | `0.0%` | 307 | 0 | `+0.0s` |
| `2026-12-10 06:30:18` | `100.0%` | `0.0%` | 307 | 0 | `+0.0s` |
| `2026-12-10 06:00:18` | `100.0%` | `0.0%` | 1 | 0 | `+0.0s` |
| `2026-12-10 05:30:18` | `16.67%` | `100.0%` | 6 | 5 | `+29.2s` |
| `2026-12-10 05:00:18` | `21.88%` | `65.0%` | 32 | 23 | `-37.6s` |
| `2026-12-10 04:30:20` | `8.06%` | `69.81%` | 62 | 45 | `-23.3s` |
| `2026-12-10 04:00:20` | `5.83%` | `81.91%` | 103 | 60 | `+198.8s` |
| `2026-12-10 03:30:17` | `6.11%` | `85.59%` | 131 | 69 | `+169.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:20.564000+00:00`.*
