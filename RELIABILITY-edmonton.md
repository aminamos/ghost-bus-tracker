# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-29T07:00:20.252000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`16.22%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`76.6%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `74` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `37` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `12` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+11.7s` (`+0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-1.0s` (`-0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 36 | 48.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 10 | 13.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 1.4% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 12 | 16.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 7 | 2 | 3 | **`42.86%`** | `0.0%` | `+0.0s` |
| **Route 004** | 12 | 5 | 4 | **`33.33%`** | `87.5%` | `+0.3 min` |
| **Route 002** | 15 | 7 | 3 | **`20.0%`** | `100.0%` | `+0.9 min` |
| **Route 009** | 13 | 6 | 2 | **`15.38%`** | `100.0%` | `+1.1 min` |
| **Route 005** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `-63.3s` |
| **Route 008** | 10 | 7 | 0 | **`0.0%`** | `60.0%` | `-51.0s` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-139.0s` |
| **Route 006** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.1 min` |
| **Route 709** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+4.0 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route A16** | `+5.8 min (+348.0s)` | `+5.8 min (+348s)` | 1 | `0.0%` |
| **Route 715** | `+4.3 min (+259.0s)` | `+4.3 min (+259s)` | 1 | `100.0%` |
| **Route 709** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 009** | `+1.1 min (+67.5s)` | `+3.3 min (+198s)` | 6 | `100.0%` |
| **Route 006** | `+1.1 min (+67.0s)` | `+2.6 min (+154s)` | 2 | `100.0%` |
| **Route 002** | `+0.9 min (+52.3s)` | `+3.1 min (+184s)` | 7 | `100.0%` |
| **Route 004** | `+0.3 min (+19.6s)` | `+1.0 min (+60s)` | 5 | `87.5%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.2 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `95.5 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.0 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.6 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.0 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.4 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.8 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.6 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `32766775` | Route 002 | `26:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32765273` | Route 004 | `25:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32765274` | Route 004 | `26:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32766771` | Route 002 | `25:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32765275` | Route 004 | `26:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32765278` | Route 004 | `25:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32766776` | Route 002 | `26:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32770118` | Route 009 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32770117` | Route 009 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32770893` | Route 511 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32770894` | Route 511 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `32770895` | Route 511 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:20` | `16.22%` | `76.6%` | 74 | 37 | `+11.7s` |
| `2026-11-29 06:30:22` | `15.32%` | `75.82%` | 124 | 76 | `+14.4s` |
| `2026-11-29 06:00:17` | `13.04%` | `75.71%` | 184 | 108 | `+46.3s` |
| `2026-11-29 05:30:19` | `14.04%` | `76.96%` | 235 | 115 | `+58.4s` |
| `2026-11-29 05:00:20` | `14.5%` | `78.64%` | 269 | 124 | `+89.0s` |
| `2026-11-29 04:30:18` | `16.0%` | `83.54%` | 300 | 136 | `+56.4s` |
| `2026-11-29 04:00:24` | `17.95%` | `81.23%` | 351 | 162 | `+80.5s` |
| `2026-11-29 03:30:18` | `18.93%` | `82.68%` | 391 | 173 | `+61.2s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:20.252000+00:00`.*
