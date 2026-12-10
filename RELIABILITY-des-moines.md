# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Des Moines Area Regional Transit Authority** in **Des Moines, IA** (Des Moines Metropolitan Area, Iowa).
> **Transit System:** DART | **Location:** Des Moines, IA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-10T07:00:20.419000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`100.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `19` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `46` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `19` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 19 | 100.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 3** | 5 | 8 | 5 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 4** | 3 | 6 | 3 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5** | 2 | 4 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 2 | 3 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 2 | 4 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| `753509` | Route 5 | `21:00:00` | `SCHEDULED` | Assigned vehicle 2364 is broadcasting off-schedule with no vehicle covering 753509 |
| `751746` | Route 11 | `21:00:00` | `SCHEDULED` | Assigned vehicle 2311 is broadcasting off-schedule with no vehicle covering 751746 |
| `752541` | Route 2 | `20:30:00` | `SCHEDULED` | Assigned vehicle 2296 is broadcasting off-schedule with no vehicle covering 752541 |
| `751892` | Route 12 | `20:30:00` | `SCHEDULED` | Assigned vehicle 2338 is broadcasting off-schedule with no vehicle covering 751892 |
| `752545` | Route 2 | `21:00:00` | `SCHEDULED` | Assigned vehicle 2347 is broadcasting off-schedule with no vehicle covering 752545 |
| `753536` | Route 5 | `21:02:00` | `SCHEDULED` | Assigned vehicle 2363 is broadcasting off-schedule with no vehicle covering 753536 |
| `751772` | Route 11 | `20:45:00` | `SCHEDULED` | Assigned vehicle 2372 is broadcasting off-schedule with no vehicle covering 751772 |
| `753390` | Route 4 | `21:00:00` | `SCHEDULED` | Assigned vehicle 2377 is broadcasting off-schedule with no vehicle covering 753390 |
| `754073` | Route 9 | `20:56:00` | `SCHEDULED` | Assigned vehicle 2368 is broadcasting off-schedule with no vehicle covering 754073 |
| `752953` | Route 3 | `20:00:00` | `SCHEDULED` | Assigned vehicle 2376 is broadcasting off-schedule with no vehicle covering 752953 |
| `753358` | Route 4 | `20:30:00` | `SCHEDULED` | Assigned vehicle 2403 is broadcasting off-schedule with no vehicle covering 753358 |
| `753799` | Route 7 | `20:30:00` | `SCHEDULED` | Assigned vehicle 2411 is broadcasting off-schedule with no vehicle covering 753799 |
| `753386` | Route 4 | `20:00:00` | `SCHEDULED` | Assigned vehicle 2306 is broadcasting off-schedule with no vehicle covering 753386 |
| `753022` | Route 3 | `21:03:00` | `SCHEDULED` | Assigned vehicle 2361 is broadcasting off-schedule with no vehicle covering 753022 |
| `753946` | Route 8 | `20:30:00` | `SCHEDULED` | Assigned vehicle 2366 is broadcasting off-schedule with no vehicle covering 753946 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:20` | `100.0%` | `0.0%` | 19 | 46 | `+0.0s` |
| `2026-12-10 06:30:18` | `100.0%` | `0.0%` | 19 | 46 | `+0.0s` |
| `2026-12-10 06:00:18` | `100.0%` | `0.0%` | 19 | 46 | `+0.0s` |
| `2026-12-10 05:30:18` | `100.0%` | `0.0%` | 19 | 46 | `+0.0s` |
| `2026-12-10 05:00:18` | `100.0%` | `0.0%` | 19 | 46 | `+0.0s` |
| `2026-12-10 04:30:20` | `100.0%` | `0.0%` | 19 | 46 | `+0.0s` |
| `2026-12-10 04:00:20` | `100.0%` | `0.0%` | 19 | 46 | `+0.0s` |
| `2026-12-10 03:30:17` | `100.0%` | `0.0%` | 19 | 46 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:20.419000+00:00`.*
