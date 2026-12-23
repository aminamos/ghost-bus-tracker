# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **King County Metro / Sound Transit** in **Seattle, WA** (Central Puget Sound Region, Washington).
> **Transit System:** Sound Transit & KCM | **Location:** Seattle, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-23T06:30:33.951000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`27.78%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `90` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `65` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `25` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 25 | 27.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route UNKNOWN** | 38 | 15 | 19 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 512** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 100232** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 100479** | 15 | 15 | 4 | **`26.67%`** | `0.0%` | `N/A` |
| **Route 578** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 594** | 4 | 7 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 100451** | 2 | 4 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 100236** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 2LINE** | 12 | 12 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 560** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `881956881` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9668 is broadcasting off-schedule with no vehicle covering 881956881 |
| `881957551` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9663 is broadcasting off-schedule with no vehicle covering 881957551 |
| `1097020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 41514 is broadcasting off-schedule with no vehicle covering 1097020 |
| `912020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9732 is broadcasting off-schedule with no vehicle covering 912020 |
| `3815020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9732 is broadcasting off-schedule with no vehicle covering 3815020 |
| `LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_1024` | Route 100479 | `06:49:30` | `DUPLICATED` | Assigned vehicle 945.190084 is broadcasting off-schedule with no vehicle covering LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_1024 |
| `1405020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9122 is broadcasting off-schedule with no vehicle covering 1405020 |
| `1268020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9212 is broadcasting off-schedule with no vehicle covering 1268020 |
| `LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_2134` | Route 100479 | `22:33:30` | `DUPLICATED` | Assigned vehicle 938.753859 is broadcasting off-schedule with no vehicle covering LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_2134 |
| `LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_1024` | Route 100479 | `06:49:30` | `DUPLICATED` | Assigned vehicle 972.644343 is broadcasting off-schedule with no vehicle covering LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_1024 |
| `LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_1024` | Route 100479 | `06:49:30` | `DUPLICATED` | Assigned vehicle 941.907893 is broadcasting off-schedule with no vehicle covering LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_1024 |
| `2697020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9305 is broadcasting off-schedule with no vehicle covering 2697020 |
| `1150020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9305 is broadcasting off-schedule with no vehicle covering 1150020 |
| `3342020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9305 is broadcasting off-schedule with no vehicle covering 3342020 |
| `881957551` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327170 is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 06:30:33` | `27.78%` | `N/A` | 90 | 65 | `N/A` |
| `2026-12-23 06:00:18` | `25.71%` | `N/A` | 105 | 70 | `N/A` |
| `2026-12-23 05:30:17` | `18.9%` | `N/A` | 127 | 75 | `N/A` |
| `2026-12-23 05:00:33` | `27.27%` | `N/A` | 132 | 75 | `N/A` |
| `2026-12-23 04:30:17` | `28.68%` | `N/A` | 136 | 82 | `N/A` |
| `2026-12-23 04:00:18` | `22.92%` | `N/A` | 144 | 92 | `N/A` |
| `2026-12-23 03:30:17` | `22.64%` | `N/A` | 159 | 103 | `N/A` |
| `2026-12-23 03:00:19` | `25.0%` | `N/A` | 192 | 110 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T06:30:33.951000+00:00`.*
