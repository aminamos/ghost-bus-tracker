# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-30T07:00:25.185000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`31.34%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`75.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `67` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `26` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `21` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+70.3s` (`+1.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+43.5s` (`+0.7 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 27 | 40.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 4 | 6.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 5 | 7.5% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 21 | 31.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 11 | 2 | 7 | **`63.64%`** | `0.0%` | `+5.8 min` |
| **Route 004** | 19 | 8 | 7 | **`36.84%`** | `81.82%` | `+2.6 min` |
| **Route 009** | 13 | 6 | 4 | **`30.77%`** | `71.43%` | `+0.8 min` |
| **Route 002** | 11 | 5 | 3 | **`27.27%`** | `100.0%` | `+0.7 min` |
| **Route 008** | 8 | 4 | 0 | **`0.0%`** | `62.5%` | `-54.1s` |
| **Route 007** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 511** | `+5.8 min (+348.0s)` | `+6.5 min (+393s)` | 2 | `0.0%` |
| **Route 004** | `+2.6 min (+159.0s)` | `+9.6 min (+574s)` | 8 | `81.82%` |
| **Route 009** | `+0.8 min (+47.7s)` | `+5.1 min (+308s)` | 6 | `71.43%` |
| **Route 002** | `+0.7 min (+41.0s)` | `+1.7 min (+100s)` | 5 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `89.0 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `93.1 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.4 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.4 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.9 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.2 / 100` |
| **Route 002** | ~45.0m | ~45.0m | **`+0.0 min`** | `99.3 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.8 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34205140` | Route 009 | `24:17:00` | `SCHEDULED` | Assigned vehicle 3365 is broadcasting off-schedule with no vehicle covering 34205140 |
| `34204206` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34205143` | Route 009 | `25:41:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204482` | Route 004 | `26:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204481` | Route 004 | `25:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34205144` | Route 009 | `26:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204205` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204487` | Route 004 | `26:49:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204488` | Route 004 | `26:19:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204208` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204480` | Route 004 | `25:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204410` | Route 004 | `25:49:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204489` | Route 004 | `26:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34205145` | Route 009 | `26:41:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34206874` | Route 511 | `26:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-30 07:00:25` | `31.34%` | `75.0%` | 67 | 26 | `+70.3s` |
| `2026-11-30 06:30:18` | `27.55%` | `61.67%` | 98 | 49 | `+461.3s` |
| `2026-11-30 06:00:17` | `24.29%` | `73.68%` | 140 | 75 | `+248.1s` |
| `2026-11-30 05:30:17` | `21.03%` | `70.42%` | 195 | 92 | `+170.5s` |
| `2026-11-30 05:00:17` | `21.49%` | `75.28%` | 242 | 106 | `+135.5s` |
| `2026-11-30 04:30:21` | `22.1%` | `79.59%` | 267 | 109 | `+157.9s` |
| `2026-11-30 04:00:24` | `24.24%` | `84.02%` | 297 | 122 | `+187.7s` |
| `2026-11-30 03:30:18` | `24.77%` | `80.25%` | 327 | 128 | `+132.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-30T07:00:25.185000+00:00`.*
