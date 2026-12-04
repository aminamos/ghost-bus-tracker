# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-04T07:00:19.821000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`23.75%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`80.77%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `80` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `40` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `19` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+46.6s` (`+0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+19.0s` (`+0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 42 | 52.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 7 | 8.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 2.5% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 1.2% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 19 | 23.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 11 | 2 | 7 | **`63.64%`** | `100.0%` | `+0.0 min` |
| **Route 002** | 12 | 5 | 4 | **`33.33%`** | `87.5%` | `+1.8 min` |
| **Route 004** | 15 | 8 | 4 | **`26.67%`** | `90.91%` | `+2.2 min` |
| **Route 009** | 13 | 6 | 3 | **`23.08%`** | `100.0%` | `+0.0 min` |
| **Route 008** | 11 | 7 | 0 | **`0.0%`** | `60.0%` | `-19.1s` |
| **Route 005** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-63.5s` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-183.0s` |
| **Route 903** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 109** | `+9.1 min (+548.0s)` | `+9.1 min (+548s)` | 1 | `0.0%` |
| **Route 004** | `+2.2 min (+130.7s)` | `+17.2 min (+1035s)` | 8 | `90.91%` |
| **Route 002** | `+1.8 min (+107.2s)` | `+5.3 min (+319s)` | 5 | `87.5%` |
| **Route 918A** | `+1.4 min (+84.0s)` | `+1.4 min (+84s)` | 1 | `100.0%` |
| **Route 903** | `+1.2 min (+74.5s)` | `+1.6 min (+93s)` | 2 | `100.0%` |
| **Route 005** | `+0.2 min (+12.2s)` | `+1.8 min (+106s)` | 4 | `100.0%` |
| **Route 511** | `+0.0 min (+2.0s)` | `+0.0 min (+2s)` | 2 | `100.0%` |
| **Route 721** | `+0.0 min (+1.0s)` | `+0.0 min (+1s)` | 1 | `100.0%` |
| **Route 009** | `+0.0 min (+0.5s)` | `+0.5 min (+28s)` | 6 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `78.7 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.5 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `93.8 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.6 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.8 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `96.1 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.0 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.3 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.5 / 100` |
| **Route 009** | ~29.0m | ~29.0m | **`+0.0 min`** | `98.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34228557` | Route 916 | `21:59:00` | `SCHEDULED` | Assigned vehicle 3050 is broadcasting off-schedule with no vehicle covering 34228557 |
| `34220991` | Route 009 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220990` | Route 009 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219593` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219591` | Route 002 | `25:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219592` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220015` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220013` | Route 004 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220014` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220012` | Route 004 | `25:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224398` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224395` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224400` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224397` | Route 511 | `25:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224394` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-04 07:00:19` | `23.75%` | `80.77%` | 80 | 40 | `+46.6s` |
| `2026-12-04 06:30:20` | `17.83%` | `81.25%` | 129 | 75 | `+61.4s` |
| `2026-12-04 06:00:17` | `16.67%` | `90.13%` | 198 | 114 | `+65.1s` |
| `2026-12-04 05:30:23` | `16.19%` | `88.94%` | 247 | 120 | `+73.3s` |
| `2026-12-04 05:00:18` | `17.63%` | `86.75%` | 295 | 136 | `+104.9s` |
| `2026-12-04 04:30:17` | `18.45%` | `84.67%` | 336 | 154 | `+103.8s` |
| `2026-12-04 04:00:17` | `17.01%` | `82.91%` | 441 | 229 | `+61.0s` |
| `2026-12-04 03:30:25` | `16.45%` | `84.94%` | 529 | 262 | `+30.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T07:00:19.821000+00:00`.*
