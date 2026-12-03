# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-03T07:00:24.562000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`100.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `286` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `286` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 286 | 100.0% |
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
| `4697128` | Route 56 | `08:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702413` | Route 9A | `06:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702644` | Route 9B | `09:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702646` | Route 9B | `11:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702435` | Route 9A | `13:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702441` | Route 9A | `15:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702449` | Route 9A | `17:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690664` | Route 10B | `14:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690669` | Route 10B | `16:32:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697125` | Route 56 | `07:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4699216` | Route 72 | `09:02:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4699220` | Route 72 | `11:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4699212` | Route 72 | `06:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690654` | Route 10B | `10:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690966` | Route 10C | `12:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-03 07:00:24` | `100.0%` | `0.0%` | 286 | 0 | `+0.0s` |
| `2026-12-03 06:30:18` | `100.0%` | `0.0%` | 286 | 0 | `+0.0s` |
| `2026-12-03 06:00:17` | `50.0%` | `0.0%` | 2 | 1 | `+0.0s` |
| `2026-12-03 05:30:19` | `16.67%` | `100.0%` | 6 | 5 | `+52.5s` |
| `2026-12-03 05:00:19` | `13.79%` | `42.11%` | 29 | 22 | `-68.3s` |
| `2026-12-03 04:30:19` | `3.17%` | `68.97%` | 63 | 46 | `-3.2s` |
| `2026-12-03 04:00:18` | `3.88%` | `79.17%` | 103 | 60 | `+18.7s` |
| `2026-12-03 03:30:19` | `6.98%` | `82.2%` | 129 | 68 | `+9.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T07:00:24.562000+00:00`.*
