# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Toronto Transit Commission** in **Toronto, ON** (Greater Toronto Area, Ontario).
> **Transit System:** TTC | **Location:** Toronto, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-23T07:00:19.170000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`8.16%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `539` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `967` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `44` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 44 | 8.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 105** | 2 | 1 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 106** | 3 | 2 | 2 | **`66.67%`** | `0.0%` | `N/A` |
| **Route 90** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 70** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 65** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 354** | 5 | 3 | 2 | **`40.0%`** | `0.0%` | `N/A` |
| **Route 84** | 6 | 5 | 2 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 51** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 12** | 3 | 3 | 1 | **`33.33%`** | `0.0%` | `N/A` |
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
| `109684020` | Route 51 | `N/A` | `SCHEDULED` | Assigned vehicle 8899 is broadcasting off-schedule with no vehicle covering 109684020 |
| `191231020` | Route 12 | `N/A` | `SCHEDULED` | Assigned vehicle 8515 is broadcasting off-schedule with no vehicle covering 191231020 |
| `9242020` | Route 105 | `N/A` | `SCHEDULED` | Assigned vehicle 3590 is broadcasting off-schedule with no vehicle covering 9242020 |
| `76254020` | Route 396 | `N/A` | `SCHEDULED` | Assigned vehicle 8923 is broadcasting off-schedule with no vehicle covering 76254020 |
| `31322020` | Route 90 | `N/A` | `SCHEDULED` | Assigned vehicle 7075 is broadcasting off-schedule with no vehicle covering 31322020 |
| `181290020` | Route 334 | `N/A` | `SCHEDULED` | Assigned vehicle 3558 is broadcasting off-schedule with no vehicle covering 181290020 |
| `177721020` | Route 900 | `N/A` | `SCHEDULED` | Assigned vehicle 7326 is broadcasting off-schedule with no vehicle covering 177721020 |
| `13463020` | Route 105 | `N/A` | `SCHEDULED` | Assigned vehicle 3590 is broadcasting off-schedule with no vehicle covering 13463020 |
| `69868020` | Route 35 | `N/A` | `SCHEDULED` | Assigned vehicle 7321 is broadcasting off-schedule with no vehicle covering 69868020 |
| `43787020` | Route 25 | `N/A` | `SCHEDULED` | Assigned vehicle 8649 is broadcasting off-schedule with no vehicle covering 43787020 |
| `120053020` | Route 129 | `N/A` | `SCHEDULED` | Assigned vehicle 3116 is broadcasting off-schedule with no vehicle covering 120053020 |
| `189532020` | Route 106 | `N/A` | `SCHEDULED` | Assigned vehicle 3589 is broadcasting off-schedule with no vehicle covering 189532020 |
| `2205020` | Route 52 | `N/A` | `SCHEDULED` | Assigned vehicle 8911 is broadcasting off-schedule with no vehicle covering 2205020 |
| `31738020` | Route 354 | `N/A` | `SCHEDULED` | Assigned vehicle 9203 is broadcasting off-schedule with no vehicle covering 31738020 |
| `96997020` | Route 315 | `N/A` | `SCHEDULED` | Assigned vehicle 8332 is broadcasting off-schedule with no vehicle covering 96997020 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:19` | `8.16%` | `N/A` | 539 | 967 | `N/A` |
| `2026-12-23 06:30:33` | `7.6%` | `N/A` | 737 | 1046 | `N/A` |
| `2026-12-23 06:00:18` | `10.96%` | `N/A` | 949 | 1061 | `N/A` |
| `2026-12-23 05:30:17` | `7.4%` | `N/A` | 1094 | 1072 | `N/A` |
| `2026-12-23 05:00:34` | `8.94%` | `N/A` | 1108 | 1105 | `N/A` |
| `2026-12-23 04:30:17` | `7.33%` | `N/A` | 1136 | 1169 | `N/A` |
| `2026-12-23 04:00:19` | `7.68%` | `N/A` | 1162 | 1302 | `N/A` |
| `2026-12-23 03:30:18` | `6.95%` | `N/A` | 1240 | 1395 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:19.170000+00:00`.*
