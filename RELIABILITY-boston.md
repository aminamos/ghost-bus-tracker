# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-12T07:00:18.416000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`56.98%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `179` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `79` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `102` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 102 | 57.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 11 | 6.1% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 112** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 91** | 27 | 0 | 27 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 106** | 23 | 0 | 23 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 99** | 16 | 0 | 16 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 66** | 4 | 2 | 2 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 741** | 3 | 1 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 1** | 5 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 110** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route Orange** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 39** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `78063212` | Route 99 | `15:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78063174` | Route 99 | `16:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78063253` | Route 91 | `17:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064627` | Route 112 | `08:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78063207` | Route 99 | `21:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78613103` | Route 741 | `25:45:00` | `SCHEDULED` | Assigned vehicle y1330 is missing from active GPS transponder fleet |
| `78064462` | Route 106 | `17:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064465` | Route 106 | `16:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064634` | Route 112 | `12:19:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78063264` | Route 91 | `09:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78063180` | Route 99 | `06:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064473` | Route 106 | `24:24:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78063231` | Route 91 | `20:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064646` | Route 112 | `16:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78064470` | Route 106 | `22:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-12 07:00:18` | `56.98%` | `0.0%` | 179 | 79 | `+0.0s` |
| `2026-12-12 06:30:17` | `37.96%` | `0.0%` | 274 | 146 | `+0.0s` |
| `2026-12-12 06:00:17` | `23.29%` | `0.0%` | 425 | 227 | `+0.0s` |
| `2026-12-12 05:30:18` | `16.11%` | `0.0%` | 602 | 276 | `+0.0s` |
| `2026-12-12 05:00:17` | `13.01%` | `0.0%` | 753 | 298 | `+0.0s` |
| `2026-12-12 04:30:17` | `12.04%` | `0.0%` | 814 | 329 | `+0.0s` |
| `2026-12-12 04:00:17` | `12.89%` | `0.0%` | 838 | 340 | `+0.0s` |
| `2026-12-12 03:30:17` | `15.9%` | `0.0%` | 874 | 375 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T07:00:18.416000+00:00`.*
