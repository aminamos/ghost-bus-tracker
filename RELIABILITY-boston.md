# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:17.475000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`24.21%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `95` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `83` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `23` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 23 | 24.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 15 | 15.8% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 112** | 22 | 0 | 22 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 741** | 3 | 1 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 31** | 11 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 28** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 110** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 57** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route Green-E** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 111** | 5 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 116** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 23** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `78205896` | Route 741 | `25:40:00` | `SCHEDULED` | Assigned vehicle y1344 is missing from active GPS transponder fleet |
| `78068372` | Route 112 | `18:16:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068357` | Route 112 | `09:53:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068358` | Route 112 | `10:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068364` | Route 112 | `14:01:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068369` | Route 112 | `16:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068361` | Route 112 | `11:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78067363` | Route 112 | `08:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068370` | Route 112 | `17:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068366` | Route 112 | `15:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068356` | Route 112 | `09:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068368` | Route 112 | `16:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068355` | Route 112 | `09:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068360` | Route 112 | `11:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78068367` | Route 112 | `15:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:17` | `24.21%` | `0.0%` | 95 | 83 | `+0.0s` |
| `2026-12-06 06:30:17` | `14.69%` | `0.0%` | 177 | 145 | `+0.0s` |
| `2026-12-06 06:00:17` | `7.04%` | `0.0%` | 341 | 243 | `+0.0s` |
| `2026-12-06 05:30:17` | `4.7%` | `0.0%` | 511 | 295 | `+0.0s` |
| `2026-12-06 05:00:17` | `4.34%` | `0.0%` | 645 | 311 | `+0.0s` |
| `2026-12-06 04:30:17` | `4.94%` | `0.0%` | 668 | 313 | `+0.0s` |
| `2026-12-06 04:00:17` | `7.08%` | `0.0%` | 678 | 325 | `+0.0s` |
| `2026-12-06 03:30:17` | `8.54%` | `0.0%` | 714 | 348 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.475000+00:00`.*
