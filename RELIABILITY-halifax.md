# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-04T07:00:19.631000+00:00` | **Source:** live GTFS-RT feed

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
| `4702446` | Route 9A | `16:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702426` | Route 9A | `10:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702432` | Route 9A | `12:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702438` | Route 9A | `14:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702418` | Route 9A | `07:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702420` | Route 9A | `08:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702427` | Route 9A | `10:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702433` | Route 9A | `12:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702439` | Route 9A | `14:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4716647` | Route 9A | `16:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690969` | Route 10C | `13:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702666` | Route 9B | `23:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690663` | Route 10B | `14:32:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702651` | Route 9B | `15:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690986` | Route 10C | `19:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-04 07:00:19` | `100.0%` | `0.0%` | 257 | 0 | `+0.0s` |
| `2026-12-04 06:30:19` | `100.0%` | `0.0%` | 257 | 0 | `+0.0s` |
| `2026-12-04 06:00:17` | `50.0%` | `0.0%` | 2 | 1 | `+0.0s` |
| `2026-12-04 05:30:19` | `28.57%` | `75.0%` | 7 | 6 | `+62.2s` |
| `2026-12-04 05:00:18` | `9.68%` | `73.91%` | 31 | 23 | `+7.9s` |
| `2026-12-04 04:30:17` | `4.69%` | `75.44%` | 64 | 45 | `-12.8s` |
| `2026-12-04 04:00:17` | `3.85%` | `75.79%` | 104 | 60 | `+23.8s` |
| `2026-12-04 03:30:20` | `6.92%` | `82.05%` | 130 | 67 | `+25.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T07:00:19.631000+00:00`.*
