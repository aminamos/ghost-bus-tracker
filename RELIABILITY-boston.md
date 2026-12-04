# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-04T07:00:17.783000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`96.72%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `702` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `34` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `679` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 679 | 96.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 51 | 0 | 51 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 211** | 45 | 0 | 45 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 96** | 44 | 0 | 44 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 42 | 0 | 42 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 112** | 37 | 0 | 37 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 95** | 36 | 0 | 36 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 94** | 30 | 0 | 30 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 217** | 9 | 0 | 9 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 111** | 383 | 3 | 380 | **`99.22%`** | `0.0%` | `+0.0s` |
| **Route 28** | 5 | 2 | 3 | **`60.0%`** | `0.0%` | `+0.0s` |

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
| `78262351` | Route 111 | `04:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262666` | Route 111 | `07:59:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260688` | Route 101 | `10:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262635` | Route 111 | `24:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262373` | Route 111 | `10:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262360` | Route 111 | `08:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262516` | Route 111 | `13:44:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262404` | Route 111 | `06:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262440` | Route 111 | `07:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78264094` | Route 96 | `14:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262523` | Route 111 | `19:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78260696` | Route 101 | `11:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262681` | Route 111 | `12:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262562` | Route 111 | `08:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262633` | Route 111 | `24:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-04 07:00:17` | `96.72%` | `0.0%` | 702 | 34 | `+0.0s` |
| `2026-12-04 06:30:17` | `86.19%` | `0.0%` | 782 | 109 | `+0.0s` |
| `2026-12-04 06:00:17` | `71.75%` | `0.0%` | 938 | 204 | `+0.0s` |
| `2026-12-04 05:30:18` | `57.6%` | `0.0%` | 1151 | 282 | `+0.0s` |
| `2026-12-04 05:00:17` | `50.08%` | `0.0%` | 1302 | 318 | `+0.0s` |
| `2026-12-04 04:30:17` | `47.88%` | `0.0%` | 1366 | 345 | `+0.0s` |
| `2026-12-04 04:00:17` | `48.05%` | `0.0%` | 1361 | 349 | `+0.0s` |
| `2026-12-04 03:30:17` | `48.62%` | `0.0%` | 1411 | 364 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T07:00:17.783000+00:00`.*
