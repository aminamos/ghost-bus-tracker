# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Milwaukee County Transit System** in **Milwaukee, WI** (Milwaukee Metropolitan Area, Wisconsin).
> **Transit System:** MCTS | **Location:** Milwaukee, WI | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-29T06:00:17.680000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`16.05%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `81` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `71` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `13` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 13 | 16.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 3 | 3.7% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 11** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 19** | 4 | 4 | 2 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 56** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 22** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 54** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route BLU** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 35** | 5 | 4 | 1 | **`20.0%`** | `0.0%` | `+0.0s` |
| **Route 15** | 6 | 5 | 1 | **`16.67%`** | `0.0%` | `+0.0s` |
| **Route GRE** | 6 | 5 | 1 | **`16.67%`** | `0.0%` | `+0.0s` |
| **Route 76** | 5 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `37842180` | Route 15 | `N/A` | `SCHEDULED` | Assigned vehicle 6421 is broadcasting off-schedule with no vehicle covering 37842180 |
| `37810865` | Route 11 | `N/A` | `SCHEDULED` | Assigned vehicle 6300 is missing from active GPS transponder fleet |
| `37808472` | Route 35 | `N/A` | `SCHEDULED` | Assigned vehicle 6113 is broadcasting off-schedule with no vehicle covering 37808472 |
| `37808154` | Route 54 | `N/A` | `SCHEDULED` | Assigned vehicle 6314 is broadcasting off-schedule with no vehicle covering 37808154 |
| `37810870` | Route 11 | `N/A` | `SCHEDULED` | Assigned vehicle 6300 is missing from active GPS transponder fleet |
| `37807505` | Route 60 | `N/A` | `SCHEDULED` | Assigned vehicle 5811 is broadcasting off-schedule with no vehicle covering 37807505 |
| `37810216` | Route 56 | `N/A` | `SCHEDULED` | Assigned vehicle 6508 is broadcasting off-schedule with no vehicle covering 37810216 |
| `37840887` | Route 14 | `N/A` | `SCHEDULED` | Assigned vehicle 6509 is broadcasting off-schedule with no vehicle covering 37840887 |
| `37808101` | Route 19 | `N/A` | `SCHEDULED` | Assigned vehicle 6532 is broadcasting off-schedule with no vehicle covering 37808101 |
| `37809993` | Route BLU | `N/A` | `SCHEDULED` | Assigned vehicle 6304 is broadcasting off-schedule with no vehicle covering 37809993 |
| `37808097` | Route 19 | `N/A` | `SCHEDULED` | Assigned vehicle 6319 is broadcasting off-schedule with no vehicle covering 37808097 |
| `37810712` | Route 22 | `N/A` | `SCHEDULED` | Assigned vehicle 5923 is broadcasting off-schedule with no vehicle covering 37810712 |
| `37809371` | Route GRE | `N/A` | `SCHEDULED` | Assigned vehicle 5605 is broadcasting off-schedule with no vehicle covering 37809371 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 06:00:17` | `16.05%` | `0.0%` | 81 | 71 | `+0.0s` |
| `2026-11-29 05:30:17` | `12.12%` | `0.0%` | 99 | 85 | `+0.0s` |
| `2026-11-29 04:30:18` | `7.76%` | `0.0%` | 116 | 92 | `+0.0s` |
| `2026-11-29 03:30:18` | `14.53%` | `0.0%` | 117 | 97 | `+0.0s` |
| `2026-11-29 01:30:18` | `5.92%` | `0.0%` | 152 | 117 | `+0.0s` |
| `2026-11-28 22:30:17` | `10.29%` | `0.0%` | 175 | 135 | `+0.0s` |
| `2026-11-28 22:00:17` | `10.06%` | `0.0%` | 179 | 136 | `+0.0s` |
| `2026-11-28 21:30:17` | `7.91%` | `0.0%` | 177 | 145 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T06:00:17.680000+00:00`.*
