# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-05T07:00:20.575000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`21.25%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`86.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `80` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `38` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `17` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+62.7s` (`+1.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+26.0s` (`+0.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 39 | 48.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 4 | 5.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 2.5% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 17 | 21.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 11 | 2 | 7 | **`63.64%`** | `0.0%` | `+0.0s` |
| **Route 004** | 14 | 7 | 4 | **`28.57%`** | `90.0%` | `+1.7 min` |
| **Route 009** | 13 | 6 | 3 | **`23.08%`** | `85.71%` | `+1.8 min` |
| **Route 002** | 13 | 5 | 3 | **`23.08%`** | `100.0%` | `+2.5 min` |
| **Route 008** | 11 | 7 | 0 | **`0.0%`** | `77.78%` | `+0.2 min` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-171.5s` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-57.5s` |
| **Route 005** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.1 min` |
| **Route 903** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 109** | `+4.3 min (+256.0s)` | `+4.3 min (+256s)` | 1 | `100.0%` |
| **Route 002** | `+2.5 min (+148.5s)` | `+4.8 min (+286s)` | 5 | `100.0%` |
| **Route 055** | `+2.5 min (+147.0s)` | `+2.5 min (+147s)` | 1 | `100.0%` |
| **Route 721** | `+2.3 min (+136.0s)` | `+2.3 min (+136s)` | 1 | `100.0%` |
| **Route 903** | `+2.2 min (+129.5s)` | `+3.7 min (+223s)` | 2 | `100.0%` |
| **Route 009** | `+1.8 min (+108.3s)` | `+10.0 min (+602s)` | 6 | `85.71%` |
| **Route 004** | `+1.7 min (+101.0s)` | `+6.0 min (+362s)` | 7 | `90.0%` |
| **Route 918A** | `+0.6 min (+34.0s)` | `+0.6 min (+34s)` | 1 | `100.0%` |
| **Route 008** | `+0.2 min (+13.2s)` | `+2.7 min (+162s)` | 7 | `77.78%` |
| **Route 005** | `+0.1 min (+6.5s)` | `+0.4 min (+24s)` | 4 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 009** | ~29.0m | ~29.0m | **`+0.0 min`** | `83.9 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `93.9 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.2 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.0 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.7 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.5 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.2 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `99.9 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34220991` | Route 009 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220990` | Route 009 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220989` | Route 009 | `25:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224397` | Route 511 | `25:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224394` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224399` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224396` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224398` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224395` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224400` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219594` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220013` | Route 004 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220012` | Route 004 | `25:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220014` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220015` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:20` | `21.25%` | `86.67%` | 80 | 38 | `+62.7s` |
| `2026-12-05 06:30:22` | `17.42%` | `78.79%` | 132 | 74 | `+303.7s` |
| `2026-12-05 06:00:18` | `16.5%` | `86.36%` | 200 | 114 | `+205.6s` |
| `2026-12-05 05:30:18` | `15.94%` | `87.75%` | 251 | 119 | `+151.2s` |
| `2026-12-05 05:00:27` | `16.61%` | `88.19%` | 295 | 134 | `+151.5s` |
| `2026-12-05 04:30:17` | `17.72%` | `85.5%` | 333 | 152 | `+157.8s` |
| `2026-12-05 04:00:21` | `15.68%` | `81.23%` | 440 | 235 | `+106.1s` |
| `2026-12-05 03:30:18` | `15.46%` | `84.92%` | 524 | 263 | `+83.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:20.575000+00:00`.*
