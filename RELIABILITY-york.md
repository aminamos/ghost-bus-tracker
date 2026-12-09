# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-09T07:00:17.810000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`12.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`95.45%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `25` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `15` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `3` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+62.5s` (`+1.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.5s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 21 | 84.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 4.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 3 | 12.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 7 | 4 | 2 | **`28.57%`** | `100.0%` | `+0.7 min` |
| **Route 9899** | 5 | 4 | 1 | **`20.0%`** | `75.0%` | `+2.1 min` |
| **Route 107** | 6 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 77** | 6 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+2.1 min (+127.5s)` | `+5.8 min (+346s)` | 4 | `75.0%` |
| **Route 77** | `+1.2 min (+69.2s)` | `+2.4 min (+142s)` | 4 | `100.0%` |
| **Route 1** | `+1.0 min (+61.0s)` | `+1.0 min (+61s)` | 1 | `100.0%` |
| **Route 20** | `+0.7 min (+42.8s)` | `+3.9 min (+235s)` | 4 | `100.0%` |
| **Route 107** | `+0.5 min (+29.3s)` | `+2.9 min (+175s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | ~17.5m | ~17.5m | **`+0.0 min`** | `87.6 / 100` |
| **Route 20** | ~11.0m | ~11.0m | **`+0.0 min`** | `85.4 / 100` |
| **Route 107** | ~6.0m | ~6.0m | **`+0.0 min`** | `81.9 / 100` |
| **Route 77** | ~10.0m | ~10.0m | **`+0.0 min`** | `88.9 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2024940` | Route 20 | `02:47:00` | `SCHEDULED` | Assigned vehicle C2005 is broadcasting off-schedule with no vehicle covering 2024940 |
| `2022519` | Route 9899 | `01:55:00` | `SCHEDULED` | Assigned vehicle M1001 is broadcasting off-schedule with no vehicle covering 2022519 |
| `2025027` | Route 20 | `02:04:00` | `SCHEDULED` | Assigned vehicle C2005 is broadcasting off-schedule with no vehicle covering 2025027 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-09 07:00:17` | `12.0%` | `95.45%` | 25 | 15 | `+62.5s` |
| `2026-12-09 06:30:18` | `0.0%` | `91.18%` | 34 | 19 | `+59.1s` |
| `2026-12-09 06:00:17` | `2.22%` | `93.18%` | 45 | 28 | `+52.0s` |
| `2026-12-09 05:30:18` | `5.97%` | `93.65%` | 67 | 44 | `+60.3s` |
| `2026-12-09 05:00:17` | `8.33%` | `87.5%` | 96 | 60 | `+57.0s` |
| `2026-12-09 04:30:21` | `3.97%` | `82.64%` | 126 | 75 | `+43.2s` |
| `2026-12-09 04:00:20` | `9.09%` | `88.57%` | 154 | 86 | `+49.5s` |
| `2026-12-09 03:30:20` | `7.69%` | `85.71%` | 182 | 100 | `+69.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:17.810000+00:00`.*
