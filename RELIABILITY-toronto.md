# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Toronto Transit Commission** in **Toronto, ON** (Greater Toronto Area, Ontario).
> **Transit System:** TTC | **Location:** Toronto, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-01T07:00:17.467000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`7.65%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `562` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `1060` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `43` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 43 | 7.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 105** | 2 | 1 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 12** | 3 | 3 | 2 | **`66.67%`** | `0.0%` | `+0.0s` |
| **Route 47** | 5 | 3 | 3 | **`60.0%`** | `0.0%` | `+0.0s` |
| **Route 339** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 70** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 106** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 90** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 900** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 373** | 3 | 3 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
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
| `36540020` | Route 339 | `N/A` | `SCHEDULED` | Assigned vehicle 3161 is broadcasting off-schedule with no vehicle covering 36540020 |
| `65345020` | Route 52 | `N/A` | `SCHEDULED` | Assigned vehicle 8921 is broadcasting off-schedule with no vehicle covering 65345020 |
| `27458020` | Route 12 | `N/A` | `SCHEDULED` | Assigned vehicle 8539 is broadcasting off-schedule with no vehicle covering 27458020 |
| `56365020` | Route 25 | `N/A` | `SCHEDULED` | Assigned vehicle 8687 is broadcasting off-schedule with no vehicle covering 56365020 |
| `21609020` | Route 105 | `N/A` | `SCHEDULED` | Assigned vehicle 7081 is broadcasting off-schedule with no vehicle covering 21609020 |
| `32959020` | Route 84 | `N/A` | `SCHEDULED` | Assigned vehicle 8727 is broadcasting off-schedule with no vehicle covering 32959020 |
| `96065020` | Route 12 | `N/A` | `SCHEDULED` | Assigned vehicle 8549 is broadcasting off-schedule with no vehicle covering 96065020 |
| `45444020` | Route 47 | `N/A` | `SCHEDULED` | Assigned vehicle 8387 is broadcasting off-schedule with no vehicle covering 45444020 |
| `62078020` | Route 47 | `N/A` | `SCHEDULED` | Assigned vehicle 7012 is broadcasting off-schedule with no vehicle covering 62078020 |
| `54511020` | Route 105 | `N/A` | `SCHEDULED` | Assigned vehicle 7081 is broadcasting off-schedule with no vehicle covering 54511020 |
| `72823020` | Route 325 | `N/A` | `SCHEDULED` | Assigned vehicle 8687 is broadcasting off-schedule with no vehicle covering 72823020 |
| `91595020` | Route 60 | `N/A` | `SCHEDULED` | Assigned vehicle 7069 is broadcasting off-schedule with no vehicle covering 91595020 |
| `34247020` | Route 306 | `N/A` | `SCHEDULED` | Assigned vehicle 6613 is missing from active GPS transponder fleet |
| `11040020` | Route 52 | `N/A` | `SCHEDULED` | Assigned vehicle 8921 is broadcasting off-schedule with no vehicle covering 11040020 |
| `96253020` | Route 334 | `N/A` | `SCHEDULED` | Assigned vehicle 7305 is broadcasting off-schedule with no vehicle covering 96253020 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-01 07:00:17` | `7.65%` | `0.0%` | 562 | 1060 | `+0.0s` |
| `2026-12-01 06:30:17` | `9.84%` | `0.0%` | 772 | 1139 | `+0.0s` |
| `2026-12-01 06:00:18` | `10.67%` | `0.0%` | 993 | 1171 | `+0.0s` |
| `2026-12-01 05:30:20` | `7.08%` | `0.0%` | 1130 | 1176 | `+0.0s` |
| `2026-12-01 05:00:17` | `8.67%` | `0.0%` | 1154 | 1223 | `+0.0s` |
| `2026-12-01 04:30:20` | `6.46%` | `0.0%` | 1177 | 1275 | `+0.0s` |
| `2026-12-01 04:00:20` | `8.27%` | `0.0%` | 1197 | 1368 | `+0.0s` |
| `2026-12-01 03:30:19` | `8.38%` | `0.0%` | 1277 | 1455 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-01T07:00:17.467000+00:00`.*
