# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **King County Metro / Sound Transit** in **Seattle, WA** (Central Puget Sound Region, Washington).
> **Transit System:** Sound Transit & KCM | **Location:** Seattle, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-08T07:00:17.980000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`16.67%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `84` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `56` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `14` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 14 | 16.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 100451** | 3 | 2 | 2 | **`66.67%`** | `0.0%` | `+0.0s` |
| **Route UNKNOWN** | 33 | 18 | 9 | **`27.27%`** | `0.0%` | `+0.0s` |
| **Route 2LINE** | 12 | 12 | 1 | **`8.33%`** | `0.0%` | `+0.0s` |
| **Route 100479** | 12 | 12 | 1 | **`8.33%`** | `0.0%` | `+0.0s` |
| **Route 594** | 6 | 7 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100236** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100232** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 578** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 560** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 574** | 2 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `881956891` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9648 is broadcasting off-schedule with no vehicle covering 881956891 |
| `79020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 41504 is broadcasting off-schedule with no vehicle covering 79020 |
| `2295020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9715 is broadcasting off-schedule with no vehicle covering 2295020 |
| `LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_2LINE_4077` | Route 2LINE | `14:14:30` | `DUPLICATED` | Assigned vehicle 685.029649 is broadcasting off-schedule with no vehicle covering LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_2LINE_4077 |
| `3660020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 61401 is broadcasting off-schedule with no vehicle covering 3660020 |
| `17100492__H:121:0:Weekday:4:26SEP:52057:12345` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:121:0:Weekday:4:26SEP:52057:12345 is missing from active GPS transponder fleet |
| `17100742__H:121:0:Weekday:4:26SEP:52051:12345` | Route 535 | `N/A` | `SCHEDULED` | Assigned vehicle H:121:0:Weekday:4:26SEP:52051:12345 is missing from active GPS transponder fleet |
| `3010020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9205 is broadcasting off-schedule with no vehicle covering 3010020 |
| `LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_2098` | Route 100479 | `16:53:30` | `DUPLICATED` | Assigned vehicle 647.741109 is broadcasting off-schedule with no vehicle covering LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_2098 |
| `881957561` | Route 100451 | `N/A` | `SCHEDULED` | Assigned vehicle 8327174 is missing from active GPS transponder fleet |
| `881957551` | Route 100451 | `N/A` | `SCHEDULED` | Assigned vehicle 8327170 is missing from active GPS transponder fleet |
| `881956901` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327170 is missing from active GPS transponder fleet |
| `851857221` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327070 is missing from active GPS transponder fleet |
| `851857161` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327081 is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 07:00:17` | `16.67%` | `0.0%` | 84 | 56 | `+0.0s` |
| `2026-12-08 06:30:18` | `21.51%` | `0.0%` | 93 | 65 | `+0.0s` |
| `2026-12-08 06:00:18` | `24.56%` | `0.0%` | 114 | 71 | `+0.0s` |
| `2026-12-08 05:30:18` | `21.88%` | `0.0%` | 128 | 78 | `+0.0s` |
| `2026-12-08 05:00:18` | `27.01%` | `0.0%` | 137 | 86 | `+0.0s` |
| `2026-12-08 04:30:18` | `23.68%` | `0.0%` | 152 | 96 | `+0.0s` |
| `2026-12-08 04:00:17` | `25.17%` | `0.0%` | 151 | 99 | `+0.0s` |
| `2026-12-08 03:30:17` | `19.05%` | `0.0%` | 21 | 109 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:17.980000+00:00`.*
