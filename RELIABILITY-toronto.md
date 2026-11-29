# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Toronto Transit Commission** in **Toronto, ON** (Greater Toronto Area, Ontario).
> **Transit System:** TTC | **Location:** Toronto, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-11-29T07:00:18.149000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`8.87%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `541` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `925` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `48` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 48 | 8.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 44** | 2 | 1 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 343** | 3 | 1 | 2 | **`66.67%`** | `0.0%` | `+0.0s` |
| **Route 106** | 3 | 2 | 2 | **`66.67%`** | `0.0%` | `+0.0s` |
| **Route 36** | 4 | 2 | 2 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 339** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 70** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 65** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 47** | 7 | 3 | 3 | **`42.86%`** | `0.0%` | `+0.0s` |
| **Route 41** | 3 | 3 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 51** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |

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
| `38605070` | Route 343 | `N/A` | `SCHEDULED` | Assigned vehicle 3145 is broadcasting off-schedule with no vehicle covering 38605070 |
| `82151070` | Route 336 | `N/A` | `SCHEDULED` | Assigned vehicle 3221 is broadcasting off-schedule with no vehicle covering 82151070 |
| `4812070` | Route 354 | `N/A` | `SCHEDULED` | Assigned vehicle 8964 is missing from active GPS transponder fleet |
| `31985070` | Route 339 | `N/A` | `SCHEDULED` | Assigned vehicle 9233 is broadcasting off-schedule with no vehicle covering 31985070 |
| `48957070` | Route 51 | `N/A` | `SCHEDULED` | Assigned vehicle 8819 is broadcasting off-schedule with no vehicle covering 48957070 |
| `46068070` | Route 41 | `N/A` | `SCHEDULED` | Assigned vehicle 7264 is broadcasting off-schedule with no vehicle covering 46068070 |
| `12892070` | Route 70 | `N/A` | `SCHEDULED` | Assigned vehicle 8572 is broadcasting off-schedule with no vehicle covering 12892070 |
| `71216070` | Route 106 | `N/A` | `SCHEDULED` | Assigned vehicle 7048 is broadcasting off-schedule with no vehicle covering 71216070 |
| `77919070` | Route 304 | `N/A` | `SCHEDULED` | Assigned vehicle 4435 is broadcasting off-schedule with no vehicle covering 77919070 |
| `54732070` | Route 129 | `N/A` | `SCHEDULED` | Assigned vehicle 3232 is broadcasting off-schedule with no vehicle covering 54732070 |
| `58852070` | Route 165 | `N/A` | `SCHEDULED` | Assigned vehicle 8880 is broadcasting off-schedule with no vehicle covering 58852070 |
| `69387070` | Route 47 | `N/A` | `SCHEDULED` | Assigned vehicle 7039 is broadcasting off-schedule with no vehicle covering 69387070 |
| `28383070` | Route 53 | `N/A` | `SCHEDULED` | Assigned vehicle 3121 is broadcasting off-schedule with no vehicle covering 28383070 |
| `15806070` | Route 36 | `N/A` | `SCHEDULED` | Assigned vehicle 3221 is broadcasting off-schedule with no vehicle covering 15806070 |
| `17528070` | Route 84 | `N/A` | `SCHEDULED` | Assigned vehicle 8721 is broadcasting off-schedule with no vehicle covering 17528070 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:18` | `8.87%` | `0.0%` | 541 | 925 | `+0.0s` |
| `2026-11-29 06:30:18` | `7.63%` | `0.0%` | 734 | 1027 | `+0.0s` |
| `2026-11-29 06:00:17` | `8.37%` | `0.0%` | 968 | 1044 | `+0.0s` |
| `2026-11-29 05:30:17` | `7.69%` | `0.0%` | 1118 | 1058 | `+0.0s` |
| `2026-11-29 05:00:18` | `7.05%` | `0.0%` | 1135 | 1069 | `+0.0s` |
| `2026-11-29 04:30:17` | `6.36%` | `0.0%` | 1132 | 1105 | `+0.0s` |
| `2026-11-29 04:00:18` | `6.71%` | `0.0%` | 1163 | 1182 | `+0.0s` |
| `2026-11-29 03:30:17` | `7.2%` | `0.0%` | 1223 | 1238 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:18.149000+00:00`.*
