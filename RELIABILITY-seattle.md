# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **King County Metro / Sound Transit** in **Seattle, WA** (Central Puget Sound Region, Washington).
> **Transit System:** Sound Transit & KCM | **Location:** Seattle, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-02T06:30:17.540000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`22.67%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `75` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `61` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `17` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 17 | 22.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route UNKNOWN** | 25 | 10 | 14 | **`56.0%`** | `0.0%` | `+0.0s` |
| **Route 100232** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 2LINE** | 12 | 12 | 1 | **`8.33%`** | `0.0%` | `+0.0s` |
| **Route 100479** | 15 | 15 | 1 | **`6.67%`** | `0.0%` | `+0.0s` |
| **Route 594** | 5 | 7 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100451** | 2 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100236** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 578** | 3 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 574** | 2 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 560** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `881956881` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9632 is broadcasting off-schedule with no vehicle covering 881956881 |
| `4397020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 41501 is broadcasting off-schedule with no vehicle covering 4397020 |
| `3568020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9737 is broadcasting off-schedule with no vehicle covering 3568020 |
| `797020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9738 is broadcasting off-schedule with no vehicle covering 797020 |
| `851839341` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8298628 is missing from active GPS transponder fleet |
| `881957551` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9802 is broadcasting off-schedule with no vehicle covering 881957551 |
| `567020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9122 is broadcasting off-schedule with no vehicle covering 567020 |
| `2226020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 51401 is broadcasting off-schedule with no vehicle covering 2226020 |
| `LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_2LINE_3075` | Route 2LINE | `14:53:30` | `DUPLICATED` | Assigned vehicle 128.797403 is broadcasting off-schedule with no vehicle covering LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_2LINE_3075 |
| `LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_2076` | Route 100479 | `14:09:30` | `DUPLICATED` | Assigned vehicle 132.329447 is broadcasting off-schedule with no vehicle covering LLR_2026-10-19_20260903_Link_Fall26PHActive_Weekday_100479_2076 |
| `1095020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9303 is broadcasting off-schedule with no vehicle covering 1095020 |
| `881957551` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8298754 is missing from active GPS transponder fleet |
| `851857191` | Route 100232 | `N/A` | `SCHEDULED` | Assigned vehicle 8298729 is missing from active GPS transponder fleet |
| `851857161` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8298729 is missing from active GPS transponder fleet |
| `851857151` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8298706 is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-02 06:30:17` | `22.67%` | `0.0%` | 75 | 61 | `+0.0s` |
| `2026-12-02 06:00:17` | `22.22%` | `0.0%` | 90 | 65 | `+0.0s` |
| `2026-12-02 05:00:17` | `26.32%` | `0.0%` | 95 | 77 | `+0.0s` |
| `2026-12-02 04:30:17` | `25.24%` | `0.0%` | 103 | 85 | `+0.0s` |
| `2026-12-02 04:00:19` | `17.39%` | `0.0%` | 115 | 92 | `+0.0s` |
| `2026-12-02 03:30:17` | `17.32%` | `0.0%` | 127 | 98 | `+0.0s` |
| `2026-12-02 02:30:17` | `25.16%` | `0.0%` | 155 | 122 | `+0.0s` |
| `2026-12-02 02:00:17` | `15.88%` | `0.0%` | 170 | 134 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-02T06:30:17.540000+00:00`.*
