# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-09T07:00:17.767000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`21.79%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`89.13%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `78` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `40` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `17` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+44.9s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+11.0s` (`+0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 41 | 52.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 3.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 2.6% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 17 | 21.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 11 | 2 | 7 | **`63.64%`** | `0.0%` | `+0.0s` |
| **Route 004** | 14 | 7 | 4 | **`28.57%`** | `90.0%` | `+1.5 min` |
| **Route 002** | 11 | 4 | 3 | **`27.27%`** | `100.0%` | `+2.1 min` |
| **Route 009** | 12 | 5 | 3 | **`25.0%`** | `100.0%` | `+0.2 min` |
| **Route 008** | 9 | 6 | 0 | **`0.0%`** | `100.0%` | `-16.8s` |
| **Route 054** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.0 min` |
| **Route 005** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `-5.8s` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-98.0s` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-164.5s` |
| **Route 903** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.1 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 007** | `+8.6 min (+516.0s)` | `+8.6 min (+516s)` | 1 | `0.0%` |
| **Route 052** | `+4.5 min (+271.0s)` | `+4.5 min (+271s)` | 1 | `100.0%` |
| **Route 109** | `+2.7 min (+164.0s)` | `+2.7 min (+164s)` | 1 | `100.0%` |
| **Route 002** | `+2.1 min (+126.2s)` | `+4.4 min (+263s)` | 4 | `100.0%` |
| **Route 903** | `+2.1 min (+124.0s)` | `+2.8 min (+169s)` | 2 | `100.0%` |
| **Route 054** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 2 | `100.0%` |
| **Route 004** | `+1.5 min (+92.1s)` | `+5.2 min (+314s)` | 7 | `90.0%` |
| **Route 009** | `+0.2 min (+9.6s)` | `+0.9 min (+52s)` | 5 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `93.8 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.4 / 100` |
| **Route 002** | ~45.0m | ~45.0m | **`+0.0 min`** | `97.2 / 100` |
| **Route 009** | ~29.0m | ~29.0m | **`+0.0 min`** | `97.6 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `97.1 / 100` |
| **Route 008** | ~29.5m | ~29.5m | **`+0.0 min`** | `98.4 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.1 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.9 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `99.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34224400` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224398` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224395` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224397` | Route 511 | `25:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224399` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224394` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224396` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219593` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220990` | Route 009 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220991` | Route 009 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220989` | Route 009 | `25:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219594` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220015` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220012` | Route 004 | `25:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220013` | Route 004 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-09 07:00:17` | `21.79%` | `89.13%` | 78 | 40 | `+44.9s` |
| `2026-12-09 06:30:19` | `18.4%` | `85.42%` | 125 | 72 | `+18.2s` |
| `2026-12-09 06:00:17` | `16.58%` | `86.9%` | 193 | 111 | `+44.8s` |
| `2026-12-09 05:30:19` | `13.64%` | `87.0%` | 242 | 119 | `+58.4s` |
| `2026-12-09 05:00:17` | `14.63%` | `90.56%` | 287 | 135 | `+70.4s` |
| `2026-12-09 04:30:22` | `15.41%` | `85.32%` | 318 | 150 | `+74.2s` |
| `2026-12-09 04:00:20` | `13.95%` | `83.19%` | 423 | 231 | `+47.9s` |
| `2026-12-09 03:30:21` | `12.94%` | `84.76%` | 510 | 264 | `+28.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:17.767000+00:00`.*
