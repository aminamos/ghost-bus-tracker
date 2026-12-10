# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-10T07:00:20.884000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`21.79%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`81.82%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `78` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `38` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `17` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+11.1s` (`+0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+5.0s` (`+0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 36 | 46.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 6 | 7.7% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 2.6% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 17 | 21.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 11 | 2 | 7 | **`63.64%`** | `0.0%` | `+0.0s` |
| **Route 004** | 14 | 7 | 4 | **`28.57%`** | `87.5%` | `+0.6 min` |
| **Route 009** | 12 | 5 | 3 | **`25.0%`** | `100.0%` | `-14.6s` |
| **Route 002** | 13 | 5 | 3 | **`23.08%`** | `80.0%` | `+1.9 min` |
| **Route 008** | 11 | 7 | 0 | **`0.0%`** | `66.67%` | `-13.0s` |
| **Route 005** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.0 min` |
| **Route 903** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-201.5s` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-105.5s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 052** | `+4.5 min (+270.0s)` | `+4.5 min (+270s)` | 1 | `100.0%` |
| **Route 002** | `+1.9 min (+115.0s)` | `+5.1 min (+308s)` | 5 | `80.0%` |
| **Route 903** | `+1.0 min (+58.5s)` | `+1.2 min (+73s)` | 2 | `100.0%` |
| **Route 007** | `+0.7 min (+44.0s)` | `+0.7 min (+44s)` | 1 | `100.0%` |
| **Route 918A** | `+0.7 min (+44.0s)` | `+0.7 min (+44s)` | 1 | `100.0%` |
| **Route 004** | `+0.6 min (+38.5s)` | `+5.1 min (+304s)` | 7 | `87.5%` |
| **Route 721** | `+0.2 min (+10.0s)` | `+0.2 min (+10s)` | 1 | `100.0%` |
| **Route 005** | `+0.0 min (+1.2s)` | `+0.4 min (+24s)` | 4 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `93.8 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.5 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.9 / 100` |
| **Route 009** | ~29.0m | ~29.0m | **`+0.0 min`** | `99.0 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.8 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.7 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.6 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `99.7 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34220989` | Route 009 | `25:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220990` | Route 009 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220991` | Route 009 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219592` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219593` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220015` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220014` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220013` | Route 004 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220012` | Route 004 | `25:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224400` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224395` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224398` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219594` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224396` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224397` | Route 511 | `25:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:20` | `21.79%` | `81.82%` | 78 | 38 | `+11.1s` |
| `2026-12-10 06:30:18` | `17.97%` | `78.02%` | 128 | 73 | `+20.6s` |
| `2026-12-10 06:00:18` | `16.92%` | `88.0%` | 195 | 110 | `+32.0s` |
| `2026-12-10 05:30:18` | `14.8%` | `90.1%` | 250 | 119 | `+53.4s` |
| `2026-12-10 05:00:18` | `15.7%` | `90.0%` | 293 | 133 | `+80.0s` |
| `2026-12-10 04:30:20` | `16.72%` | `83.92%` | 323 | 145 | `+79.6s` |
| `2026-12-10 04:00:22` | `15.1%` | `84.4%` | 437 | 230 | `+55.1s` |
| `2026-12-10 03:30:17` | `14.34%` | `84.55%` | 523 | 260 | `+56.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:20.884000+00:00`.*
