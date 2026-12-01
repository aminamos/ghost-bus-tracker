# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-01T07:00:17.859000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`40.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`80.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `25` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `15` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `10` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+23.0s` (`+0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+16.0s` (`+0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 12 | 48.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 12.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 10 | 40.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 107** | 6 | 2 | 4 | **`66.67%`** | `50.0%` | `-4.0s` |
| **Route 20** | 7 | 4 | 3 | **`42.86%`** | `100.0%` | `+0.4 min` |
| **Route 77** | 6 | 4 | 2 | **`33.33%`** | `50.0%` | `-26.5s` |
| **Route 9899** | 5 | 4 | 1 | **`20.0%`** | `100.0%` | `+1.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+1.4 min (+85.8s)` | `+3.4 min (+205s)` | 4 | `100.0%` |
| **Route 20** | `+0.4 min (+25.0s)` | `+0.9 min (+57s)` | 4 | `100.0%` |
| **Route 1** | `+0.3 min (+16.0s)` | `+0.3 min (+16s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 77** | ~10.0m | ~10.0m | **`+0.0 min`** | `81.5 / 100` |
| **Route 107** | ~6.0m | ~6.0m | **`+0.0 min`** | `83.1 / 100` |
| **Route 9899** | ~17.5m | ~17.5m | **`+0.0 min`** | `92.1 / 100` |
| **Route 20** | ~11.0m | ~11.0m | **`+0.0 min`** | `96.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2025841` | Route 107 | `02:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2024939` | Route 20 | `02:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2025157` | Route 77 | `02:31:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2025028` | Route 20 | `02:26:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2025187` | Route 77 | `02:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2024940` | Route 20 | `02:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2025840` | Route 107 | `02:54:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2025907` | Route 107 | `02:22:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2022511` | Route 9899 | `02:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2025919` | Route 107 | `02:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-01 07:00:17` | `40.0%` | `80.0%` | 25 | 15 | `+23.0s` |
| `2026-12-01 06:30:18` | `44.12%` | `73.68%` | 34 | 19 | `+76.8s` |
| `2026-12-01 06:00:20` | `40.0%` | `85.19%` | 45 | 28 | `+35.4s` |
| `2026-12-01 05:30:31` | `44.12%` | `81.58%` | 68 | 46 | `+60.6s` |
| `2026-12-01 05:00:17` | `0.0%` | `0.0%` | 0 | 0 | `+0.0s` |
| `2026-12-01 04:30:30` | `4.76%` | `88.33%` | 126 | 75 | `+26.3s` |
| `2026-12-01 03:30:26` | `2.79%` | `89.08%` | 179 | 97 | `+41.1s` |
| `2026-12-01 03:00:17` | `7.73%` | `87.96%` | 207 | 111 | `+46.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-01T07:00:17.859000+00:00`.*
