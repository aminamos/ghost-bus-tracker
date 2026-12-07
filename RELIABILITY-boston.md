# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-07T07:00:17.663000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`55.88%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `68` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `58` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `38` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 38 | 55.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 1 | 1.5% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 112** | 37 | 0 | 37 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 28** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `+0.0s` |
| **Route Green-D** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 57** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 23** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route Green-B** | 2 | 5 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 111** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route Green-E** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 116** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `78266943` | Route 112 | `08:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260507` | Route 112 | `08:29:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266964` | Route 112 | `19:01:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260519` | Route 112 | `13:02:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260536` | Route 112 | `19:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260518` | Route 112 | `12:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260515` | Route 112 | `11:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266938` | Route 112 | `06:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260505` | Route 112 | `07:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260532` | Route 112 | `18:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266940` | Route 112 | `07:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266937` | Route 112 | `08:09:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260535` | Route 112 | `19:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266967` | Route 112 | `20:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260531` | Route 112 | `17:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-07 07:00:17` | `55.88%` | `0.0%` | 68 | 58 | `+0.0s` |
| `2026-12-07 06:30:18` | `30.89%` | `0.0%` | 123 | 90 | `+0.0s` |
| `2026-12-07 06:00:17` | `16.73%` | `0.0%` | 257 | 183 | `+0.0s` |
| `2026-12-07 05:30:17` | `8.69%` | `0.0%` | 449 | 258 | `+0.0s` |
| `2026-12-07 05:00:19` | `7.28%` | `0.0%` | 591 | 274 | `+0.0s` |
| `2026-12-07 04:30:17` | `6.54%` | `0.0%` | 642 | 283 | `+0.0s` |
| `2026-12-07 04:00:17` | `7.79%` | `0.0%` | 655 | 297 | `+0.0s` |
| `2026-12-07 03:30:17` | `11.22%` | `0.0%` | 686 | 309 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-07T07:00:17.663000+00:00`.*
