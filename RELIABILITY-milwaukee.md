# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Milwaukee County Transit System** in **Milwaukee, WI** (Milwaukee Metropolitan Area, Wisconsin).
> **Transit System:** MCTS | **Location:** Milwaukee, WI | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-10T06:30:18.541000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`11.11%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `63` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `69` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `7` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 7 | 11.1% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 12** | 2 | 3 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 66** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route BLU** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 19** | 4 | 5 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route CN1** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route RED** | 5 | 4 | 1 | **`20.0%`** | `0.0%` | `+0.0s` |
| **Route 21** | 5 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 30** | 6 | 5 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 80** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route GRE** | 7 | 5 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `37919929` | Route BLU | `N/A` | `SCHEDULED` | Assigned vehicle 5902 is broadcasting off-schedule with no vehicle covering 37919929 |
| `37923478` | Route 19 | `N/A` | `SCHEDULED` | Assigned vehicle 6527 is broadcasting off-schedule with no vehicle covering 37923478 |
| `37923158` | Route RED | `N/A` | `SCHEDULED` | Assigned vehicle 6209 is broadcasting off-schedule with no vehicle covering 37923158 |
| `37920088` | Route CN1 | `N/A` | `SCHEDULED` | Assigned vehicle 1002 is broadcasting off-schedule with no vehicle covering 37920088 |
| `37920584` | Route 12 | `N/A` | `SCHEDULED` | Assigned vehicle 5710 is broadcasting off-schedule with no vehicle covering 37920584 |
| `37932352` | Route 66 | `N/A` | `SCHEDULED` | Assigned vehicle 5728 is broadcasting off-schedule with no vehicle covering 37932352 |
| `37928771` | Route 11 | `N/A` | `SCHEDULED` | Assigned vehicle 5506 is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 06:30:18` | `11.11%` | `0.0%` | 63 | 69 | `+0.0s` |
| `2026-12-10 06:00:18` | `9.2%` | `73.58%` | 87 | 85 | `+86.7s` |
| `2026-12-10 05:30:23` | `8.82%` | `78.02%` | 102 | 99 | `+97.2s` |
| `2026-12-10 05:00:18` | `8.18%` | `77.42%` | 110 | 103 | `+105.4s` |
| `2026-12-10 03:30:17` | `11.45%` | `0.0%` | 131 | 120 | `+0.0s` |
| `2026-12-10 02:30:17` | `13.33%` | `0.0%` | 150 | 139 | `+0.0s` |
| `2026-12-10 00:30:17` | `12.7%` | `0.0%` | 189 | 168 | `+0.0s` |
| `2026-12-09 22:30:18` | `5.2%` | `0.0%` | 250 | 218 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T06:30:18.541000+00:00`.*
