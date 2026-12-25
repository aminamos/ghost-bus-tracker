# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Toronto Transit Commission** in **Toronto, ON** (Greater Toronto Area, Ontario).
> **Transit System:** TTC | **Location:** Toronto, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-25T07:00:22.093000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`7.92%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `544` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `951` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `43` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `N/A` (`N/A`) | Average delay across all active tracked runs |
| **Median Delay** | `N/A` (`N/A`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 43 | 7.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 1 | 0.2% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 105** | 2 | 1 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 106** | 3 | 2 | 2 | **`66.67%`** | `0.0%` | `N/A` |
| **Route 44** | 5 | 2 | 3 | **`60.0%`** | `0.0%` | `N/A` |
| **Route 339** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 70** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 65** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 84** | 6 | 5 | 2 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 51** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 41** | 3 | 3 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 396** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| *No routes reported delay data in current snapshot* | - | - | - | - |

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
| `109684020` | Route 51 | `N/A` | `SCHEDULED` | Assigned vehicle 8795 is broadcasting off-schedule with no vehicle covering 109684020 |
| `139205020` | Route 44 | `N/A` | `SCHEDULED` | Assigned vehicle 3263 is broadcasting off-schedule with no vehicle covering 139205020 |
| `9242020` | Route 105 | `N/A` | `SCHEDULED` | Assigned vehicle 3516 is broadcasting off-schedule with no vehicle covering 9242020 |
| `102994020` | Route 41 | `N/A` | `SCHEDULED` | Assigned vehicle 9450 is broadcasting off-schedule with no vehicle covering 102994020 |
| `76254020` | Route 396 | `N/A` | `SCHEDULED` | Assigned vehicle 8924 is broadcasting off-schedule with no vehicle covering 76254020 |
| `177721020` | Route 900 | `N/A` | `SCHEDULED` | Assigned vehicle 7241 is broadcasting off-schedule with no vehicle covering 177721020 |
| `13463020` | Route 105 | `N/A` | `SCHEDULED` | Assigned vehicle 3516 is broadcasting off-schedule with no vehicle covering 13463020 |
| `69868020` | Route 35 | `N/A` | `SCHEDULED` | Assigned vehicle 7242 is broadcasting off-schedule with no vehicle covering 69868020 |
| `120053020` | Route 129 | `N/A` | `SCHEDULED` | Assigned vehicle 9221 is broadcasting off-schedule with no vehicle covering 120053020 |
| `189532020` | Route 106 | `N/A` | `SCHEDULED` | Assigned vehicle 7006 is broadcasting off-schedule with no vehicle covering 189532020 |
| `2205020` | Route 52 | `N/A` | `SCHEDULED` | Assigned vehicle 8759 is broadcasting off-schedule with no vehicle covering 2205020 |
| `47964020` | Route 168 | `N/A` | `SCHEDULED` | Assigned vehicle 7313 is broadcasting off-schedule with no vehicle covering 47964020 |
| `96997020` | Route 315 | `N/A` | `SCHEDULED` | Assigned vehicle 8391 is broadcasting off-schedule with no vehicle covering 96997020 |
| `146998020` | Route 89 | `N/A` | `SCHEDULED` | Assigned vehicle 7116 is broadcasting off-schedule with no vehicle covering 146998020 |
| `190852020` | Route 44 | `N/A` | `SCHEDULED` | Assigned vehicle 3263 is broadcasting off-schedule with no vehicle covering 190852020 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:22` | `7.92%` | `N/A` | 544 | 951 | `N/A` |
| `2026-12-25 06:30:17` | `8.93%` | `N/A` | 739 | 1002 | `N/A` |
| `2026-12-25 06:00:17` | `11.65%` | `N/A` | 962 | 1009 | `N/A` |
| `2026-12-25 05:30:19` | `8.0%` | `N/A` | 1087 | 1001 | `N/A` |
| `2026-12-25 05:00:19` | `10.2%` | `N/A` | 1108 | 1041 | `N/A` |
| `2026-12-25 04:30:17` | `8.24%` | `N/A` | 1131 | 1146 | `N/A` |
| `2026-12-25 04:00:18` | `8.74%` | `N/A` | 1160 | 1251 | `N/A` |
| `2026-12-25 03:30:17` | `7.49%` | `N/A` | 1232 | 1340 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:22.093000+00:00`.*
