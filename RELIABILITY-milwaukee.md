# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Milwaukee County Transit System** in **Milwaukee, WI** (Milwaukee Metropolitan Area, Wisconsin).
> **Transit System:** MCTS | **Location:** Milwaukee, WI | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-06T07:00:20.855000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`14.71%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `34` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `32` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `5` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+0.0s` (`+0.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 5 | 14.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route GRE** | 3 | 3 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 15** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route RED** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 30** | 6 | 5 | 1 | **`16.67%`** | `0.0%` | `+0.0s` |
| **Route 54** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route CN1** | 5 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route BLU** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 80** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| *All active tracked routes currently operating within nominal bounds* | - | - | - | - |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| *Insufficient route frequency data in current snapshot* | - | - | - | - |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `37808097` | Route 19 | `N/A` | `SCHEDULED` | Assigned vehicle 6501 is missing from active GPS transponder fleet |
| `37808311` | Route RED | `N/A` | `SCHEDULED` | Assigned vehicle 6400 is missing from active GPS transponder fleet |
| `37809369` | Route GRE | `N/A` | `SCHEDULED` | Assigned vehicle 5614 is broadcasting off-schedule with no vehicle covering 37809369 |
| `37842173` | Route 15 | `N/A` | `SCHEDULED` | Assigned vehicle 6520 is broadcasting off-schedule with no vehicle covering 37842173 |
| `37810342` | Route 30 | `N/A` | `SCHEDULED` | Assigned vehicle 5809 is broadcasting off-schedule with no vehicle covering 37810342 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:20` | `14.71%` | `0.0%` | 34 | 32 | `+0.0s` |
| `2026-12-06 06:30:18` | `5.45%` | `0.0%` | 55 | 51 | `+0.0s` |
| `2026-12-06 06:00:18` | `11.25%` | `0.0%` | 80 | 72 | `+0.0s` |
| `2026-12-06 05:30:17` | `9.57%` | `0.0%` | 94 | 82 | `+0.0s` |
| `2026-12-06 05:00:18` | `7.77%` | `0.0%` | 103 | 90 | `+0.0s` |
| `2026-12-06 04:30:17` | `9.91%` | `0.0%` | 111 | 91 | `+0.0s` |
| `2026-12-06 04:00:19` | `8.18%` | `0.0%` | 110 | 93 | `+0.0s` |
| `2026-12-06 03:30:18` | `7.63%` | `0.0%` | 118 | 95 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:20.855000+00:00`.*
