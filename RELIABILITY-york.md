# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-11-29T07:00:20.386000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`10.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`88.89%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `20` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `15` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+109.1s` (`+1.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+49.0s` (`+0.8 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 16 | 80.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 10.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 2 | 10.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 9899** | 4 | 3 | 1 | **`25.0%`** | `66.67%` | `+3.2 min` |
| **Route 77** | 6 | 4 | 1 | **`16.67%`** | `80.0%` | `+2.8 min` |
| **Route 107** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.1 min` |
| **Route 1** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.7 min` |
| **Route 20** | 4 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+3.2 min (+191.7s)` | `+9.7 min (+581s)` | 3 | `66.67%` |
| **Route 77** | `+2.8 min (+165.8s)` | `+6.7 min (+401s)` | 4 | `80.0%` |
| **Route 1** | `+1.7 min (+100.0s)` | `+2.5 min (+152s)` | 2 | `100.0%` |
| **Route 107** | `+1.1 min (+64.0s)` | `+2.6 min (+156s)` | 2 | `100.0%` |
| **Route 20** | `+0.4 min (+26.0s)` | `+1.0 min (+58s)` | 3 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | ~26.0m | ~26.0m | **`+0.0 min`** | `82.4 / 100` |
| **Route 77** | ~12.0m | ~12.0m | **`+0.0 min`** | `78.4 / 100` |
| **Route 107** | ~11.0m | ~11.0m | **`+0.0 min`** | `91.4 / 100` |
| **Route 1** | ~13.0m | ~13.0m | **`+0.0 min`** | `93.3 / 100` |
| **Route 20** | ~19.0m | ~19.0m | **`+0.0 min`** | `97.7 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2023444` | Route 9899 | `01:56:00` | `SCHEDULED` | Assigned vehicle M2233 is broadcasting off-schedule with no vehicle covering 2023444 |
| `2027239` | Route 77 | `02:05:00` | `SCHEDULED` | Assigned vehicle C1715 is broadcasting off-schedule with no vehicle covering 2027239 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:20` | `10.0%` | `88.89%` | 20 | 15 | `+109.1s` |
| `2026-11-29 06:30:20` | `3.45%` | `78.57%` | 29 | 19 | `+59.3s` |
| `2026-11-29 06:00:17` | `6.98%` | `85.0%` | 43 | 27 | `+92.3s` |
| `2026-11-29 05:30:17` | `0.0%` | `80.0%` | 60 | 40 | `+101.8s` |
| `2026-11-29 05:00:21` | `12.66%` | `86.96%` | 79 | 53 | `+69.2s` |
| `2026-11-29 04:30:18` | `9.17%` | `84.85%` | 109 | 63 | `+98.8s` |
| `2026-11-29 04:00:21` | `6.82%` | `82.11%` | 132 | 76 | `+120.5s` |
| `2026-11-29 03:30:18` | `8.23%` | `85.42%` | 158 | 87 | `+98.2s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:20.386000+00:00`.*
