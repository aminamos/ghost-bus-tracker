# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Toronto Transit Commission** in **Toronto, ON** (Greater Toronto Area, Ontario).
> **Transit System:** TTC | **Location:** Toronto, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-14T07:00:18.871000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`7.56%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `536` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `957` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `40` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 40 | 7.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 7 | 1.3% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 365** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 106** | 3 | 2 | 2 | **`66.67%`** | `0.0%` | `N/A` |
| **Route 395** | 3 | 1 | 2 | **`66.67%`** | `0.0%` | `N/A` |
| **Route 325** | 4 | 2 | 2 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 339** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 70** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 65** | 2 | 3 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 396** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 168** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 51** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |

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
| `43959010` | Route 106 | `N/A` | `SCHEDULED` | Assigned vehicle 3598 is broadcasting off-schedule with no vehicle covering 43959010 |
| `58294010` | Route 339 | `N/A` | `SCHEDULED` | Assigned vehicle 8964 is broadcasting off-schedule with no vehicle covering 58294010 |
| `33228010` | Route 396 | `N/A` | `SCHEDULED` | Assigned vehicle 8911 is broadcasting off-schedule with no vehicle covering 33228010 |
| `36551010` | Route 343 | `N/A` | `SCHEDULED` | Assigned vehicle 3204 is broadcasting off-schedule with no vehicle covering 36551010 |
| `65319010` | Route 512 | `N/A` | `SCHEDULED` | Assigned vehicle 4597 is broadcasting off-schedule with no vehicle covering 65319010 |
| `68223010` | Route 168 | `N/A` | `SCHEDULED` | Assigned vehicle 6199 is broadcasting off-schedule with no vehicle covering 68223010 |
| `86593010` | Route 386 | `N/A` | `SCHEDULED` | Assigned vehicle 3556 is broadcasting off-schedule with no vehicle covering 86593010 |
| `92267010` | Route 35 | `N/A` | `SCHEDULED` | Assigned vehicle 6164 is broadcasting off-schedule with no vehicle covering 92267010 |
| `28487010` | Route 325 | `N/A` | `SCHEDULED` | Assigned vehicle 6698 is broadcasting off-schedule with no vehicle covering 28487010 |
| `77342010` | Route 25 | `N/A` | `SCHEDULED` | Assigned vehicle 8795 is broadcasting off-schedule with no vehicle covering 77342010 |
| `91725010` | Route 352 | `N/A` | `SCHEDULED` | Assigned vehicle 8822 is broadcasting off-schedule with no vehicle covering 91725010 |
| `88767010` | Route 129 | `N/A` | `SCHEDULED` | Assigned vehicle 8948 is broadcasting off-schedule with no vehicle covering 88767010 |
| `5731010` | Route 27 | `N/A` | `SCHEDULED` | Assigned vehicle 7271 is broadcasting off-schedule with no vehicle covering 5731010 |
| `73749010` | Route 395 | `N/A` | `SCHEDULED` | Assigned vehicle 3402 is broadcasting off-schedule with no vehicle covering 73749010 |
| `30247010` | Route 36 | `N/A` | `SCHEDULED` | Assigned vehicle 3123 is broadcasting off-schedule with no vehicle covering 30247010 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:00:18` | `7.56%` | `N/A` | 536 | 957 | `N/A` |
| `2026-12-14 06:30:34` | `8.89%` | `N/A` | 693 | 1009 | `N/A` |
| `2026-12-14 06:00:18` | `9.31%` | `N/A` | 943 | 1018 | `N/A` |
| `2026-12-14 05:30:18` | `10.26%` | `N/A` | 1087 | 1050 | `N/A` |
| `2026-12-14 05:00:33` | `10.29%` | `N/A` | 1086 | 1039 | `N/A` |
| `2026-12-14 04:30:33` | `9.21%` | `N/A` | 1090 | 1075 | `N/A` |
| `2026-12-14 04:00:17` | `8.33%` | `N/A` | 1112 | 1197 | `N/A` |
| `2026-12-14 03:30:19` | `8.46%` | `N/A` | 1186 | 1224 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:00:18.871000+00:00`.*
