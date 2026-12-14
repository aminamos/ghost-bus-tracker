# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-14T07:00:34.063000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`17.54%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`68.57%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `57` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `25` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `10` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+34.2s` (`+0.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-18.0s` (`-0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 24 | 42.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 8 | 14.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 5.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 10 | 17.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 8 | 2 | 3 | **`37.5%`** | `0.0%` | `N/A` |
| **Route 004** | 15 | 8 | 4 | **`26.67%`** | `81.82%` | `+2.8 min` |
| **Route 002** | 13 | 6 | 3 | **`23.08%`** | `100.0%` | `+0.3 min` |
| **Route 008** | 10 | 5 | 0 | **`0.0%`** | `33.33%` | `-89.1s` |
| **Route 009** | 9 | 5 | 0 | **`0.0%`** | `57.14%` | `+0.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 004** | `+2.8 min (+165.3s)` | `+11.8 min (+709s)` | 8 | `81.82%` |
| **Route 009** | `+0.4 min (+23.7s)` | `+11.4 min (+687s)` | 5 | `57.14%` |
| **Route 002** | `+0.3 min (+16.2s)` | `+0.9 min (+52s)` | 6 | `100.0%` |
| **Route 056** | `-0.4 min (-22.0s)` | `-0.4 min (-22s)` | 1 | `100.0%` |
| **Route 005** | `-1.0 min (-59.0s)` | `-1.0 min (-59s)` | 1 | `100.0%` |
| **Route 008** | `-1.5 min (-89.1s)` | `-0.3 min (-18s)` | 5 | `33.33%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `81.9 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `86.6 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `90.2 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.0 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.0 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.1 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.2 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.9 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34206873` | Route 511 | `26:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34206874` | Route 511 | `26:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34206872` | Route 511 | `25:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204482` | Route 004 | `26:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204481` | Route 004 | `25:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204206` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204489` | Route 004 | `26:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204480` | Route 004 | `25:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204208` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204205` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:00:34` | `17.54%` | `68.57%` | 57 | 25 | `+34.2s` |
| `2026-12-14 06:30:50` | `14.67%` | `74.07%` | 78 | 43 | `-3.9s` |
| `2026-12-14 06:00:34` | `8.47%` | `75.51%` | 126 | 78 | `+21.9s` |
| `2026-12-14 05:30:23` | `6.13%` | `74.15%` | 172 | 93 | `+0.2s` |
| `2026-12-14 05:00:50` | `6.09%` | `79.89%` | 210 | 105 | `+107.5s` |
| `2026-12-14 04:30:47` | `5.96%` | `81.82%` | 232 | 110 | `+9.3s` |
| `2026-12-14 04:00:19` | `6.25%` | `84.72%` | 257 | 123 | `+24.1s` |
| `2026-12-14 03:30:34` | `6.11%` | `83.4%` | 282 | 130 | `+16.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:00:34.063000+00:00`.*
