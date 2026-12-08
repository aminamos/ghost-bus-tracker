# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-08T07:00:19.942000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`100.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `257` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `257` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 257 | 100.0% |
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
| **Route 135** | 7 | 0 | 7 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| `4702418` | Route 9A | `07:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690670` | Route 10B | `16:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702432` | Route 9A | `12:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697152` | Route 56 | `20:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697149` | Route 56 | `19:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697155` | Route 56 | `22:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697158` | Route 56 | `23:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690962` | Route 10C | `10:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690985` | Route 10C | `19:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690978` | Route 10C | `16:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690971` | Route 10C | `14:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690966` | Route 10C | `12:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690662` | Route 10B | `14:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690658` | Route 10B | `12:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690957` | Route 10C | `08:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 07:00:19` | `100.0%` | `0.0%` | 257 | 0 | `+0.0s` |
| `2026-12-08 06:30:24` | `100.0%` | `0.0%` | 257 | 0 | `+0.0s` |
| `2026-12-08 06:00:18` | `50.0%` | `0.0%` | 2 | 1 | `+0.0s` |
| `2026-12-08 05:30:21` | `20.0%` | `75.0%` | 5 | 4 | `-4.5s` |
| `2026-12-08 05:00:24` | `10.0%` | `70.0%` | 30 | 23 | `-41.5s` |
| `2026-12-08 04:30:29` | `6.35%` | `68.42%` | 63 | 45 | `-43.4s` |
| `2026-12-08 04:00:17` | `4.95%` | `80.0%` | 101 | 60 | `+21.8s` |
| `2026-12-08 03:30:19` | `6.2%` | `82.76%` | 129 | 69 | `+17.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:19.942000+00:00`.*
