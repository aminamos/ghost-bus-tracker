# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-06T07:00:17.910000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`5.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`84.21%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `20` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `14` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+146.1s` (`+2.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+34.0s` (`+0.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 16 | 80.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 15.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1 | 5.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 4 | 3 | 1 | **`25.0%`** | `100.0%` | `+0.1 min` |
| **Route 107** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |
| **Route 77** | 6 | 4 | 0 | **`0.0%`** | `66.67%` | `+3.5 min` |
| **Route 9899** | 4 | 3 | 0 | **`0.0%`** | `75.0%` | `+4.3 min` |
| **Route 1** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+4.3 min (+259.8s)` | `+10.6 min (+637s)` | 3 | `75.0%` |
| **Route 77** | `+3.5 min (+213.0s)` | `+8.3 min (+500s)` | 4 | `66.67%` |
| **Route 1** | `+1.9 min (+114.0s)` | `+3.7 min (+223s)` | 2 | `100.0%` |
| **Route 107** | `+0.9 min (+55.0s)` | `+2.5 min (+152s)` | 2 | `100.0%` |
| **Route 20** | `+0.1 min (+3.7s)` | `+0.5 min (+30s)` | 3 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 77** | ~12.0m | ~12.0m | **`+0.0 min`** | `73.7 / 100` |
| **Route 9899** | ~26.0m | ~26.0m | **`+0.0 min`** | `85.1 / 100` |
| **Route 1** | ~13.0m | ~13.0m | **`+0.0 min`** | `86.0 / 100` |
| **Route 107** | ~11.0m | ~11.0m | **`+0.0 min`** | `91.3 / 100` |
| **Route 20** | ~19.0m | ~19.0m | **`+0.0 min`** | `98.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2027121` | Route 20 | `02:10:00` | `SCHEDULED` | Assigned vehicle C2619 is broadcasting off-schedule with no vehicle covering 2027121 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:17` | `5.0%` | `84.21%` | 20 | 14 | `+146.1s` |
| `2026-12-06 06:30:18` | `6.9%` | `88.89%` | 29 | 18 | `+45.8s` |
| `2026-12-06 06:00:18` | `9.3%` | `94.87%` | 43 | 25 | `+51.1s` |
| `2026-12-06 05:30:17` | `0.0%` | `85.0%` | 60 | 40 | `+68.2s` |
| `2026-12-06 05:00:18` | `10.13%` | `84.51%` | 79 | 52 | `+58.2s` |
| `2026-12-06 04:30:17` | `6.42%` | `87.25%` | 109 | 61 | `+56.8s` |
| `2026-12-06 04:00:18` | `4.55%` | `84.92%` | 132 | 75 | `+64.4s` |
| `2026-12-06 03:30:18` | `4.49%` | `89.93%` | 156 | 90 | `+53.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.910000+00:00`.*
