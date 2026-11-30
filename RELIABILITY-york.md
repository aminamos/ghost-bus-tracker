# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-11-30T07:00:25.236000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`5.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`89.47%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `20` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `13` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+99.4s` (`+1.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 17 | 85.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 10.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1 | 5.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 77** | 5 | 3 | 1 | **`20.0%`** | `100.0%` | `+0.7 min` |
| **Route 107** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |
| **Route 20** | 5 | 4 | 0 | **`0.0%`** | `80.0%` | `+2.3 min` |
| **Route 9899** | 5 | 3 | 0 | **`0.0%`** | `80.0%` | `+3.3 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+3.3 min (+196.6s)` | `+14.3 min (+859s)` | 3 | `80.0%` |
| **Route 20** | `+2.3 min (+139.6s)` | `+9.1 min (+548s)` | 4 | `80.0%` |
| **Route 77** | `+0.7 min (+40.2s)` | `+2.8 min (+168s)` | 3 | `100.0%` |
| **Route 107** | `+0.4 min (+24.5s)` | `+0.8 min (+49s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | ~23.0m | ~23.0m | **`+0.0 min`** | `75.9 / 100` |
| **Route 20** | ~23.0m | ~23.0m | **`+0.0 min`** | `84.6 / 100` |
| **Route 77** | ~20.0m | ~20.0m | **`+0.0 min`** | `93.8 / 100` |
| **Route 107** | ~10.0m | ~10.0m | **`+0.0 min`** | `95.9 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2028440` | Route 77 | `02:04:00` | `SCHEDULED` | Assigned vehicle C1702 is broadcasting off-schedule with no vehicle covering 2028440 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-30 07:00:25` | `5.0%` | `89.47%` | 20 | 13 | `+99.4s` |
| `2026-11-30 06:30:18` | `16.0%` | `80.95%` | 25 | 15 | `+89.0s` |
| `2026-11-30 06:00:17` | `8.33%` | `78.79%` | 36 | 21 | `+30.9s` |
| `2026-11-30 05:30:17` | `3.92%` | `81.63%` | 51 | 34 | `+97.5s` |
| `2026-11-30 05:00:17` | `14.06%` | `83.64%` | 64 | 38 | `+46.5s` |
| `2026-11-30 04:30:21` | `7.59%` | `87.67%` | 79 | 40 | `+80.5s` |
| `2026-11-30 04:00:20` | `3.49%` | `84.34%` | 86 | 45 | `+75.4s` |
| `2026-11-30 03:30:18` | `4.35%` | `87.5%` | 92 | 53 | `+69.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-30T07:00:25.236000+00:00`.*
