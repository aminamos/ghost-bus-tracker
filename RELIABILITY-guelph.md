# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Guelph Transit** in **Guelph, ON** (City of Guelph, Ontario).
> **Transit System:** Guelph Transit | **Location:** Guelph, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-29T07:00:18.964000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`58.48%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `342` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `5` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `200` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 200 | 58.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 134 | 39.2% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 3001** | 39 | 0 | 39 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2997** | 21 | 0 | 21 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2991** | 20 | 0 | 20 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2994** | 20 | 0 | 20 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2992** | 20 | 0 | 20 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3014** | 20 | 0 | 20 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3013** | 20 | 0 | 20 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3005** | 20 | 0 | 20 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3002** | 20 | 0 | 20 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3032** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `481381` | Route 3001 | `16:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478793` | Route 2991 | `18:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478794` | Route 2991 | `18:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `479539` | Route 2994 | `09:26:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `479045` | Route 2992 | `12:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `479046` | Route 2992 | `12:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `479047` | Route 2992 | `13:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481377` | Route 3001 | `14:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481397` | Route 3001 | `14:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481380` | Route 3001 | `15:44:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481400` | Route 3001 | `16:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481383` | Route 3001 | `17:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481403` | Route 3001 | `17:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `479552` | Route 2994 | `15:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481404` | Route 3001 | `18:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:18` | `58.48%` | `0.0%` | 342 | 5 | `+0.0s` |
| `2026-11-29 06:30:19` | `57.97%` | `0.0%` | 345 | 5 | `+0.0s` |
| `2026-11-29 06:00:17` | `58.65%` | `0.0%` | 341 | 2 | `+0.0s` |
| `2026-11-29 05:30:17` | `52.76%` | `0.0%` | 381 | 32 | `+0.0s` |
| `2026-11-29 05:00:18` | `15.07%` | `0.0%` | 73 | 33 | `+0.0s` |
| `2026-11-29 04:30:18` | `23.33%` | `0.0%` | 90 | 33 | `+0.0s` |
| `2026-11-29 04:00:18` | `30.1%` | `0.0%` | 103 | 33 | `+0.0s` |
| `2026-11-29 03:30:17` | `36.61%` | `0.0%` | 112 | 31 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:18.964000+00:00`.*
