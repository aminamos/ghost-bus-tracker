# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-05T07:00:20.297000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`4.35%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`90.91%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `23` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `15` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+95.6s` (`+1.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 20 | 87.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 8.7% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1 | 4.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 9899** | 5 | 4 | 1 | **`20.0%`** | `75.0%` | `+3.0 min` |
| **Route 20** | 7 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.1 min` |
| **Route 107** | 6 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 77** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `+2.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+3.0 min (+182.5s)` | `+6.5 min (+390s)` | 4 | `75.0%` |
| **Route 1** | `+2.7 min (+163.0s)` | `+2.7 min (+163s)` | 1 | `100.0%` |
| **Route 77** | `+2.4 min (+143.5s)` | `+6.2 min (+372s)` | 4 | `75.0%` |
| **Route 20** | `+1.1 min (+65.9s)` | `+4.1 min (+248s)` | 4 | `100.0%` |
| **Route 107** | `+0.5 min (+29.3s)` | `+3.9 min (+234s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | ~17.5m | ~17.5m | **`+0.0 min`** | `84.6 / 100` |
| **Route 107** | ~6.0m | ~6.0m | **`+0.0 min`** | `73.9 / 100` |
| **Route 20** | ~11.0m | ~11.0m | **`+0.0 min`** | `84.2 / 100` |
| **Route 77** | ~23.0m | ~23.0m | **`+0.0 min`** | `90.0 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2022510` | Route 9899 | `01:58:00` | `SCHEDULED` | Assigned vehicle M1115 is broadcasting off-schedule with no vehicle covering 2022510 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:20` | `4.35%` | `90.91%` | 23 | 15 | `+95.6s` |
| `2026-12-05 06:30:20` | `0.0%` | `91.18%` | 34 | 19 | `+118.0s` |
| `2026-12-05 06:00:18` | `8.89%` | `90.24%` | 45 | 28 | `+95.7s` |
| `2026-12-05 05:30:18` | `5.88%` | `81.25%` | 68 | 47 | `+138.4s` |
| `2026-12-05 05:00:31` | `7.29%` | `85.39%` | 96 | 63 | `+132.5s` |
| `2026-12-05 04:30:17` | `10.48%` | `83.78%` | 124 | 73 | `+106.2s` |
| `2026-12-05 04:00:20` | `6.58%` | `84.51%` | 152 | 86 | `+87.9s` |
| `2026-12-05 03:30:18` | `7.69%` | `86.31%` | 182 | 100 | `+99.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:20.297000+00:00`.*
