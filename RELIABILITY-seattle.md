# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **King County Metro / Sound Transit** in **Seattle, WA** (Central Puget Sound Region, Washington).
> **Transit System:** Sound Transit & KCM | **Location:** Seattle, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-04T06:30:17.782000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`23.75%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `80` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `60` | GPS transponders broadcasting valid coordinates |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 19 | 23.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route UNKNOWN** | 26 | 11 | 15 | **`57.69%`** | `0.0%` | `+0.0s` |
| **Route 578** | 3 | 3 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 100232** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 100236** | 4 | 2 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 100479** | 15 | 15 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 560** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 2LINE** | 12 | 12 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100451** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 594** | 5 | 7 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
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
| `17100491__H:121:0:Weekday:4:26SEP:52062:12345` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:121:0:Weekday:4:26SEP:52062:12345 is missing from active GPS transponder fleet |
| `17100423__H:121:0:Weekday:4:26SEP:52062:12345` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:121:0:Weekday:4:26SEP:52062:12345 is missing from active GPS transponder fleet |
| `1095020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9731 is broadcasting off-schedule with no vehicle covering 1095020 |
| `17100742__H:121:0:Weekday:4:26SEP:52051:12345` | Route 535 | `N/A` | `SCHEDULED` | Assigned vehicle H:121:0:Weekday:4:26SEP:52051:12345 is missing from active GPS transponder fleet |
| `567020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9207 is broadcasting off-schedule with no vehicle covering 567020 |
| `3010020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9201 is broadcasting off-schedule with no vehicle covering 3010020 |
| `4397020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9219 is broadcasting off-schedule with no vehicle covering 4397020 |
| `2226020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9309 is broadcasting off-schedule with no vehicle covering 2226020 |
| `3568020` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9302 is broadcasting off-schedule with no vehicle covering 3568020 |
| `881957551` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327170 is missing from active GPS transponder fleet |
| `881956881` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327168 is missing from active GPS transponder fleet |
| `851839341` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327005 is missing from active GPS transponder fleet |
| `560092381` | Route 100236 | `N/A` | `SCHEDULED` | Assigned vehicle 8327079 is missing from active GPS transponder fleet |
| `350247351` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327079 is missing from active GPS transponder fleet |
| `851857151` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8327070 is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-04 06:30:17` | `23.75%` | `0.0%` | 80 | 60 | `+0.0s` |
| `2026-12-04 06:00:17` | `20.0%` | `0.0%` | 100 | 69 | `+0.0s` |
| `2026-12-04 05:30:17` | `22.77%` | `0.0%` | 101 | 75 | `+0.0s` |
| `2026-12-04 05:00:17` | `27.68%` | `0.0%` | 112 | 81 | `+0.0s` |
| `2026-12-04 04:30:17` | `28.95%` | `0.0%` | 114 | 89 | `+0.0s` |
| `2026-12-04 04:00:17` | `19.4%` | `0.0%` | 134 | 98 | `+0.0s` |
| `2026-12-04 03:30:17` | `21.74%` | `0.0%` | 138 | 109 | `+0.0s` |
| `2026-12-04 03:00:17` | `18.07%` | `0.0%` | 166 | 126 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T06:30:17.782000+00:00`.*
