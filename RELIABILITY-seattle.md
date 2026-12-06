# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **King County Metro / Sound Transit** in **Seattle, WA** (Central Puget Sound Region, Washington).
> **Transit System:** Sound Transit & KCM | **Location:** Seattle, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:17.475000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`23.19%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `69` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `52` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `16` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 16 | 23.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route UNKNOWN** | 22 | 9 | 12 | **`54.55%`** | `0.0%` | `+0.0s` |
| **Route 100451** | 2 | 3 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 512** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 100232** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 594** | 6 | 6 | 1 | **`16.67%`** | `0.0%` | `+0.0s` |
| **Route 560** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100236** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100479** | 13 | 13 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 574** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 2LINE** | 12 | 12 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `881889721` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9667 is broadcasting off-schedule with no vehicle covering 881889721 |
| `881890391` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9688 is broadcasting off-schedule with no vehicle covering 881890391 |
| `4694070` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9721 is broadcasting off-schedule with no vehicle covering 4694070 |
| `2456070` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9734 is broadcasting off-schedule with no vehicle covering 2456070 |
| `851768081` | Route 100232 | `N/A` | `SCHEDULED` | Assigned vehicle 8326818 is missing from active GPS transponder fleet |
| `851768131` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8326818 is missing from active GPS transponder fleet |
| `851768101` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8326812 is missing from active GPS transponder fleet |
| `881890381` | Route 100451 | `N/A` | `SCHEDULED` | Assigned vehicle 8326864 is missing from active GPS transponder fleet |
| `881889731` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8326864 is missing from active GPS transponder fleet |
| `881890391` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8326865 is missing from active GPS transponder fleet |
| `17103568__H:171:5:Saturday:4:26SEP:57012:6` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:171:5:Saturday:4:26SEP:57012:6 is missing from active GPS transponder fleet |
| `704070` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9122 is broadcasting off-schedule with no vehicle covering 704070 |
| `17103498__H:171:5:Saturday:4:26SEP:57013:6` | Route 512 | `N/A` | `SCHEDULED` | Assigned vehicle H:171:5:Saturday:4:26SEP:57013:6 is missing from active GPS transponder fleet |
| `17103569__H:171:5:Saturday:4:26SEP:57013:6` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle H:171:5:Saturday:4:26SEP:57013:6 is missing from active GPS transponder fleet |
| `923070` | Route 594 | `N/A` | `SCHEDULED` | Assigned vehicle 9221 is broadcasting off-schedule with no vehicle covering 923070 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:17` | `23.19%` | `0.0%` | 69 | 52 | `+0.0s` |
| `2026-12-06 06:30:17` | `19.51%` | `0.0%` | 82 | 60 | `+0.0s` |
| `2026-12-06 06:00:17` | `15.38%` | `0.0%` | 91 | 66 | `+0.0s` |
| `2026-12-06 05:30:17` | `14.43%` | `0.0%` | 97 | 69 | `+0.0s` |
| `2026-12-06 05:00:17` | `18.45%` | `0.0%` | 103 | 73 | `+0.0s` |
| `2026-12-06 04:30:17` | `15.45%` | `0.0%` | 110 | 78 | `+0.0s` |
| `2026-12-06 04:00:17` | `23.89%` | `0.0%` | 113 | 80 | `+0.0s` |
| `2026-12-06 03:30:17` | `24.8%` | `0.0%` | 125 | 85 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.475000+00:00`.*
