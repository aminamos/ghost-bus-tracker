# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-12T06:30:17.911000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`12.71%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`80.43%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `118` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `71` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `15` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+35.3s` (`+0.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+16.0s` (`+0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 74 | 62.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 12 | 10.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 6 | 5.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 15 | 12.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 6 | 2 | 4 | **`66.67%`** | `0.0%` | `+0.0s` |
| **Route 002** | 13 | 5 | 5 | **`38.46%`** | `83.33%` | `+3.0 min` |
| **Route 903** | 3 | 2 | 1 | **`33.33%`** | `100.0%` | `+0.8 min` |
| **Route 004** | 16 | 9 | 4 | **`25.0%`** | `80.0%` | `+1.3 min` |
| **Route 053** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-11.5s` |
| **Route 523** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-140.5s` |
| **Route 008** | 12 | 9 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 005** | 7 | 6 | 0 | **`0.0%`** | `100.0%` | `-8.6s` |
| **Route 107** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-35.0s` |
| **Route 052** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-7.5s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 707** | `+7.4 min (+444.0s)` | `+7.4 min (+444s)` | 1 | `0.0%` |
| **Route 119** | `+5.7 min (+339.0s)` | `+5.7 min (+339s)` | 1 | `0.0%` |
| **Route 716** | `+3.9 min (+232.0s)` | `+3.9 min (+232s)` | 1 | `100.0%` |
| **Route 002** | `+3.0 min (+180.8s)` | `+8.8 min (+531s)` | 5 | `83.33%` |
| **Route 103** | `+2.9 min (+174.0s)` | `+2.9 min (+174s)` | 1 | `100.0%` |
| **Route 901** | `+2.9 min (+172.5s)` | `+9.7 min (+584s)` | 3 | `75.0%` |
| **Route 715** | `+2.7 min (+163.0s)` | `+2.7 min (+163s)` | 1 | `100.0%` |
| **Route 009** | `+2.4 min (+143.3s)` | `+7.2 min (+435s)` | 5 | `83.33%` |
| **Route 721** | `+1.8 min (+110.0s)` | `+1.8 min (+110s)` | 1 | `100.0%` |
| **Route 004** | `+1.3 min (+78.4s)` | `+8.2 min (+491s)` | 9 | `80.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 901** | ~30.0m | ~30.0m | **`+0.0 min`** | `84.2 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `87.5 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `87.6 / 100` |
| **Route 009** | ~40.5m | ~40.5m | **`+0.0 min`** | `92.5 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.3 / 100` |
| **Route 901** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.5 / 100` |
| **Route 009** | ~23.0m | ~23.0m | **`+0.0 min`** | `94.7 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `96.5 / 100` |
| **Route 007** | ~20.0m | ~20.0m | **`+0.0 min`** | `97.5 / 100` |
| **Route 008** | ~29.5m | ~29.5m | **`+0.0 min`** | `98.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34228634` | Route 917 | `24:01:00` | `SCHEDULED` | Assigned vehicle 2708 is missing from active GPS transponder fleet |
| `34219590` | Route 002 | `24:53:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219593` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219592` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219591` | Route 002 | `25:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34227839` | Route 903 | `25:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220014` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220015` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220013` | Route 004 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220012` | Route 004 | `25:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219594` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224393` | Route 511 | `25:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224395` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224394` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224396` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-12 06:30:17` | `12.71%` | `80.43%` | 118 | 71 | `+35.3s` |
| `2026-12-12 06:00:26` | `9.14%` | `87.82%` | 186 | 113 | `+53.3s` |
| `2026-12-12 05:30:21` | `10.17%` | `86.34%` | 236 | 120 | `+57.0s` |
| `2026-12-12 05:00:17` | `10.36%` | `86.78%` | 280 | 135 | `+117.4s` |
| `2026-12-12 04:30:18` | `12.13%` | `84.67%` | 305 | 145 | `+108.6s` |
| `2026-12-12 04:00:18` | `10.98%` | `86.54%` | 419 | 235 | `+59.3s` |
| `2026-12-12 03:30:18` | `10.34%` | `81.11%` | 503 | 263 | `+70.5s` |
| `2026-12-12 03:00:18` | `11.31%` | `85.6%` | 566 | 269 | `+49.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T06:30:17.911000+00:00`.*
