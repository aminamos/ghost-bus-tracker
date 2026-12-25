# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **King County Metro / Sound Transit** in **Seattle, WA** (Central Puget Sound Region, Washington).
> **Transit System:** Sound Transit & KCM | **Location:** Seattle, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:21.447000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`19.74%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `76` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `55` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `15` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 15 | 19.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route UNKNOWN** | 23 | 11 | 12 | **`52.17%`** | `0.0%` | `N/A` |
| **Route 100451** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 2LINE** | 12 | 12 | 1 | **`8.33%`** | `0.0%` | `N/A` |
| **Route 100236** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 100232** | 5 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 594** | 5 | 7 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 560** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 578** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 100479** | 13 | 13 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 512** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `1097020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 41515 is broadcasting off-schedule with no vehicle covering 1097020 |
| `LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_2LINE_4059` | Route 2LINE | `11:34:30` | `DUPLICATED` | Assigned vehicle 113.880156 is broadcasting off-schedule with no vehicle covering LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_2LINE_4059 |
| `1428020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9722 is broadcasting off-schedule with no vehicle covering 1428020 |
| `3224020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 61406 is broadcasting off-schedule with no vehicle covering 3224020 |
| `476020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9203 is broadcasting off-schedule with no vehicle covering 476020 |
| `770020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9212 is broadcasting off-schedule with no vehicle covering 770020 |
| `881957561` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327174 is missing from active GPS transponder fleet |
| `881957551` | Route 100451 | `N/A` | `SCHEDULED` | Assigned vehicle 8327170 is missing from active GPS transponder fleet |
| `881956901` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327170 is missing from active GPS transponder fleet |
| `881956891` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327166 is missing from active GPS transponder fleet |
| `17091286__H:123:0:Weekday:1:26SEP:52055:12345` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:123:0:Weekday:1:26SEP:52055:12345 is missing from active GPS transponder fleet |
| `851857221` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327070 is missing from active GPS transponder fleet |
| `851857211` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327067 is missing from active GPS transponder fleet |
| `851857161` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327081 is missing from active GPS transponder fleet |
| `17091528__H:123:0:Weekday:1:26SEP:52053:12345` | Route 535 | `N/A` | `SCHEDULED` | Assigned vehicle H:123:0:Weekday:1:26SEP:52053:12345 is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:21` | `19.74%` | `N/A` | 76 | 55 | `N/A` |
| `2026-12-25 06:30:17` | `20.93%` | `N/A` | 86 | 62 | `N/A` |
| `2026-12-25 06:00:17` | `27.37%` | `N/A` | 95 | 67 | `N/A` |
| `2026-12-25 05:30:18` | `20.75%` | `N/A` | 106 | 74 | `N/A` |
| `2026-12-25 05:00:19` | `28.83%` | `N/A` | 111 | 82 | `N/A` |
| `2026-12-25 04:30:17` | `30.0%` | `N/A` | 120 | 86 | `N/A` |
| `2026-12-25 04:00:18` | `20.45%` | `N/A` | 132 | 90 | `N/A` |
| `2026-12-25 03:30:17` | `25.35%` | `N/A` | 142 | 100 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:21.447000+00:00`.*
