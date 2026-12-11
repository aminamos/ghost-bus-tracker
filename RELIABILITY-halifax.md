# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-11T07:00:17.765000+00:00` | **Source:** live GTFS-RT feed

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
| `4690648` | Route 10B | `07:53:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690652` | Route 10B | `09:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690655` | Route 10B | `11:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690956` | Route 10C | `07:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690961` | Route 10C | `09:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690657` | Route 10B | `12:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4691139` | Route 135 | `07:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702639` | Route 9B | `06:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690667` | Route 10B | `15:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697123` | Route 56 | `06:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702650` | Route 9B | `15:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702655` | Route 9B | `17:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702659` | Route 9B | `19:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702663` | Route 9B | `21:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702668` | Route 9B | `25:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-11 07:00:17` | `100.0%` | `0.0%` | 257 | 0 | `+0.0s` |
| `2026-12-11 06:30:18` | `100.0%` | `0.0%` | 257 | 0 | `+0.0s` |
| `2026-12-11 06:00:17` | `100.0%` | `0.0%` | 1 | 0 | `+0.0s` |
| `2026-12-11 05:30:30` | `20.0%` | `75.0%` | 5 | 4 | `-12.5s` |
| `2026-12-10 23:30:17` | `16.43%` | `62.39%` | 286 | 127 | `+319.8s` |
| `2026-12-10 23:00:23` | `15.13%` | `55.88%` | 337 | 169 | `+390.6s` |
| `2026-12-10 22:30:17` | `14.72%` | `55.19%` | 428 | 225 | `+359.3s` |
| `2026-12-10 22:00:22` | `14.45%` | `49.76%` | 519 | 263 | `+388.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-11T07:00:17.765000+00:00`.*
