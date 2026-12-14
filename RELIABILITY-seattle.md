# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **King County Metro / Sound Transit** in **Seattle, WA** (Central Puget Sound Region, Washington).
> **Transit System:** Sound Transit & KCM | **Location:** Seattle, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-14T07:00:18.610000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`27.54%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `69` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `52` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `19` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 19 | 27.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route UNKNOWN** | 23 | 7 | 16 | **`69.57%`** | `0.0%` | `N/A` |
| **Route 100232** | 6 | 3 | 1 | **`16.67%`** | `0.0%` | `N/A` |
| **Route 100479** | 13 | 13 | 1 | **`7.69%`** | `0.0%` | `N/A` |
| **Route 100236** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 2LINE** | 12 | 12 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 574** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 594** | 4 | 5 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 100451** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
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
| `881925891` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9687 is broadcasting off-schedule with no vehicle covering 881925891 |
| `851804801` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8326925 is missing from active GPS transponder fleet |
| `851804721` | Route 100232 | `N/A` | `SCHEDULED` | Assigned vehicle 8326926 is missing from active GPS transponder fleet |
| `851804791` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8326926 is missing from active GPS transponder fleet |
| `867187601` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9802 is broadcasting off-schedule with no vehicle covering 867187601 |
| `2641010` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 61404 is broadcasting off-schedule with no vehicle covering 2641010 |
| `867187601` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8326933 is missing from active GPS transponder fleet |
| `881925221` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8326977 is missing from active GPS transponder fleet |
| `881925891` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8326975 is missing from active GPS transponder fleet |
| `17083823__H:113:6:Sunday:1:26SEP:51021:1234567` | Route 512 | `N/A` | `SCHEDULED` | Assigned vehicle H:113:6:Sunday:1:26SEP:51021:1234567 is missing from active GPS transponder fleet |
| `LLR_2026-10-04_20260903_Link_Fall26PHActive_Sunday_100479_1044` | Route 100479 | `11:50:30` | `DUPLICATED` | Assigned vehicle 169.139395 is broadcasting off-schedule with no vehicle covering LLR_2026-10-04_20260903_Link_Fall26PHActive_Sunday_100479_1044 |
| `17083948__H:113:6:Sunday:1:26SEP:51017:1234567` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:113:6:Sunday:1:26SEP:51017:1234567 is missing from active GPS transponder fleet |
| `17083888__H:113:6:Sunday:1:26SEP:51018:1234567` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:113:6:Sunday:1:26SEP:51018:1234567 is missing from active GPS transponder fleet |
| `17083887__H:113:6:Sunday:1:26SEP:51020:1234567` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:113:6:Sunday:1:26SEP:51020:1234567 is missing from active GPS transponder fleet |
| `17083947__H:113:6:Sunday:1:26SEP:51020:1234567` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:113:6:Sunday:1:26SEP:51020:1234567 is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:00:18` | `27.54%` | `N/A` | 69 | 52 | `N/A` |
| `2026-12-14 06:30:34` | `22.37%` | `N/A` | 76 | 59 | `N/A` |
| `2026-12-14 06:00:18` | `20.48%` | `N/A` | 83 | 59 | `N/A` |
| `2026-12-14 05:30:18` | `16.67%` | `N/A` | 96 | 66 | `N/A` |
| `2026-12-14 05:00:32` | `18.89%` | `N/A` | 90 | 65 | `N/A` |
| `2026-12-14 04:30:32` | `17.43%` | `N/A` | 109 | 74 | `N/A` |
| `2026-12-14 04:00:18` | `18.69%` | `N/A` | 107 | 75 | `N/A` |
| `2026-12-14 03:30:18` | `15.83%` | `N/A` | 120 | 84 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:00:18.610000+00:00`.*
