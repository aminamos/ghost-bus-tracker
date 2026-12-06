# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:17.858000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`100.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `160` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `160` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 160 | 100.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 56** | 30 | 0 | 30 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10C** | 29 | 0 | 29 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10B** | 29 | 0 | 29 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 9B** | 28 | 0 | 28 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 9A** | 27 | 0 | 27 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 72** | 17 | 0 | 17 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| `4690907` | Route 10C | `16:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690606` | Route 10B | `17:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697080` | Route 56 | `19:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697085` | Route 56 | `21:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690600` | Route 10B | `14:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690603` | Route 10B | `16:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4703119` | Route 9A | `21:19:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4703139` | Route 9B | `22:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697083` | Route 56 | `20:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697070` | Route 56 | `14:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697075` | Route 56 | `16:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690912` | Route 10C | `19:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690607` | Route 10B | `18:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690913` | Route 10C | `20:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697069` | Route 56 | `13:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:17` | `100.0%` | `0.0%` | 160 | 0 | `+0.0s` |
| `2026-12-06 06:30:18` | `100.0%` | `0.0%` | 160 | 0 | `+0.0s` |
| `2026-12-06 06:00:18` | `0.0%` | `0.0%` | 0 | 0 | `+0.0s` |
| `2026-12-06 05:30:17` | `0.0%` | `33.33%` | 4 | 3 | `-136.0s` |
| `2026-12-06 05:00:18` | `0.0%` | `41.67%` | 14 | 14 | `-53.4s` |
| `2026-12-06 04:30:17` | `6.52%` | `74.36%` | 46 | 38 | `-10.4s` |
| `2026-12-06 04:00:18` | `2.44%` | `80.52%` | 82 | 57 | `+53.9s` |
| `2026-12-06 03:30:18` | `5.43%` | `84.03%` | 129 | 74 | `+63.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.858000+00:00`.*
