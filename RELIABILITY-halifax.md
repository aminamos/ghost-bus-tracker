# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-05T07:00:19.698000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`100.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `184` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `184` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 184 | 100.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 56** | 36 | 0 | 36 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 72** | 31 | 0 | 31 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10B** | 31 | 0 | 31 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10C** | 31 | 0 | 31 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 9B** | 28 | 0 | 28 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 9A** | 27 | 0 | 27 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| `4697010` | Route 56 | `16:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697007` | Route 56 | `14:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4696997` | Route 56 | `09:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4696990` | Route 56 | `06:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4699122` | Route 72 | `09:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697000` | Route 56 | `11:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702302` | Route 9A | `08:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702862` | Route 9A | `23:58:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702311` | Route 9A | `14:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702308` | Route 9A | `12:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702305` | Route 9A | `10:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702857` | Route 9A | `18:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702314` | Route 9A | `16:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690524` | Route 10B | `07:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702551` | Route 9B | `07:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:19` | `100.0%` | `0.0%` | 184 | 0 | `+0.0s` |
| `2026-12-05 06:30:20` | `100.0%` | `0.0%` | 184 | 0 | `+0.0s` |
| `2026-12-05 06:00:18` | `50.0%` | `0.0%` | 2 | 1 | `+0.0s` |
| `2026-12-05 05:30:18` | `11.11%` | `75.0%` | 9 | 8 | `-8.2s` |
| `2026-12-05 05:00:28` | `13.79%` | `61.9%` | 29 | 22 | `-29.1s` |
| `2026-12-05 04:30:17` | `9.84%` | `79.59%` | 61 | 45 | `+7.8s` |
| `2026-12-05 04:00:19` | `8.08%` | `76.14%` | 99 | 60 | `+64.9s` |
| `2026-12-05 03:30:18` | `7.09%` | `83.05%` | 127 | 67 | `+209.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:19.698000+00:00`.*
