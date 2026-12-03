# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-03T07:00:25.470000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`23.08%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`82.98%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `78` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `39` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `18` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+7.4s` (`+0.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+16.0s` (`+0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 39 | 50.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 7 | 9.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 1.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 18 | 23.1% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 10 | 2 | 8 | **`80.0%`** | `0.0%` | `+0.0s` |
| **Route 004** | 12 | 6 | 4 | **`33.33%`** | `100.0%` | `+1.1 min` |
| **Route 009** | 12 | 5 | 3 | **`25.0%`** | `100.0%` | `+0.0 min` |
| **Route 002** | 13 | 5 | 3 | **`23.08%`** | `100.0%` | `+1.3 min` |
| **Route 008** | 11 | 7 | 0 | **`0.0%`** | `90.0%` | `-8.9s` |
| **Route 903** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 005** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `-134.8s` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-74.0s` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-185.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 109** | `+6.9 min (+412.0s)` | `+6.9 min (+412s)` | 1 | `0.0%` |
| **Route 052** | `+3.9 min (+236.0s)` | `+3.9 min (+236s)` | 1 | `100.0%` |
| **Route 002** | `+1.3 min (+80.0s)` | `+2.1 min (+124s)` | 5 | `100.0%` |
| **Route 903** | `+1.3 min (+80.0s)` | `+2.5 min (+152s)` | 2 | `100.0%` |
| **Route 004** | `+1.1 min (+63.9s)` | `+2.8 min (+170s)` | 6 | `100.0%` |
| **Route 918A** | `+0.2 min (+15.0s)` | `+0.2 min (+15s)` | 1 | `100.0%` |
| **Route 721** | `+0.0 min (+2.0s)` | `+0.0 min (+2s)` | 1 | `100.0%` |
| **Route 009** | `+0.0 min (+0.6s)` | `+0.8 min (+50s)` | 5 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `83.0 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.1 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.7 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.5 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `96.2 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.6 / 100` |
| **Route 009** | ~29.0m | ~29.0m | **`+0.0 min`** | `98.2 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.2 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34219593` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220991` | Route 009 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220990` | Route 009 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220989` | Route 009 | `25:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224396` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224399` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224394` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224397` | Route 511 | `25:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224400` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224395` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224398` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224393` | Route 511 | `25:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219594` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220012` | Route 004 | `25:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220014` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-03 07:00:25` | `23.08%` | `82.98%` | 78 | 39 | `+7.4s` |
| `2026-12-03 06:30:18` | `18.25%` | `85.57%` | 126 | 74 | `+36.5s` |
| `2026-12-03 06:00:17` | `16.33%` | `88.59%` | 196 | 113 | `+64.9s` |
| `2026-12-03 05:30:23` | `14.75%` | `91.58%` | 244 | 118 | `+62.8s` |
| `2026-12-03 05:00:20` | `16.26%` | `86.32%` | 289 | 134 | `+78.5s` |
| `2026-12-03 04:30:23` | `17.9%` | `86.72%` | 324 | 150 | `+75.7s` |
| `2026-12-03 04:00:18` | `16.59%` | `79.54%` | 428 | 231 | `+74.2s` |
| `2026-12-03 03:30:21` | `15.25%` | `84.38%` | 518 | 261 | `+69.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T07:00:25.470000+00:00`.*
