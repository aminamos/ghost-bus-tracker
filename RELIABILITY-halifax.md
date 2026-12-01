# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-01T07:00:17.836000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`100.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `364` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `364` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 364 | 100.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 1** | 107 | 0 | 107 | **`100.0%`** | `0.0%` | `+0.0s` |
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
| `4702444` | Route 9A | `16:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4716653` | Route 9B | `17:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702638` | Route 9B | `06:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690980` | Route 10C | `17:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690973` | Route 10C | `15:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702454` | Route 9A | `18:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702465` | Route 9A | `24:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702462` | Route 9A | `22:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702458` | Route 9A | `20:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690677` | Route 10B | `19:19:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702447` | Route 9A | `17:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690672` | Route 10B | `17:32:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4690324` | Route 1 | `18:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4699216` | Route 72 | `09:02:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4699212` | Route 72 | `06:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-01 07:00:17` | `100.0%` | `0.0%` | 364 | 0 | `+0.0s` |
| `2026-12-01 06:30:18` | `100.0%` | `0.0%` | 364 | 0 | `+0.0s` |
| `2026-12-01 06:00:19` | `50.0%` | `0.0%` | 2 | 1 | `+0.0s` |
| `2026-12-01 05:30:27` | `14.29%` | `60.0%` | 7 | 6 | `-89.4s` |
| `2026-12-01 05:00:17` | `16.13%` | `57.14%` | 31 | 24 | `-43.9s` |
| `2026-12-01 04:30:26` | `5.97%` | `73.33%` | 67 | 47 | `-38.0s` |
| `2026-12-01 04:00:27` | `8.49%` | `80.21%` | 106 | 59 | `+31.2s` |
| `2026-12-01 03:30:23` | `10.37%` | `80.0%` | 135 | 69 | `+14.2s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-01T07:00:17.836000+00:00`.*
