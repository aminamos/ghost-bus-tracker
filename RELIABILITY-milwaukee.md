# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Milwaukee County Transit System** in **Milwaukee, WI** (Milwaukee Metropolitan Area, Wisconsin).
> **Transit System:** MCTS | **Location:** Milwaukee, WI | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-12T06:30:18.416000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`14.52%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `62` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `70` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `9` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 9 | 14.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 22** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 12** | 2 | 3 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route BLU** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 15** | 4 | 4 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route CN1** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 19** | 5 | 5 | 1 | **`20.0%`** | `0.0%` | `+0.0s` |
| **Route RED** | 5 | 4 | 1 | **`20.0%`** | `0.0%` | `+0.0s` |
| **Route 30** | 6 | 4 | 1 | **`16.67%`** | `0.0%` | `+0.0s` |
| **Route GRE** | 7 | 5 | 1 | **`14.29%`** | `0.0%` | `+0.0s` |
| **Route 21** | 5 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `37929496` | Route 30 | `N/A` | `SCHEDULED` | Assigned vehicle 5909 is broadcasting off-schedule with no vehicle covering 37929496 |
| `37919929` | Route BLU | `N/A` | `SCHEDULED` | Assigned vehicle 5900 is broadcasting off-schedule with no vehicle covering 37919929 |
| `37923478` | Route 19 | `N/A` | `SCHEDULED` | Assigned vehicle 6018 is broadcasting off-schedule with no vehicle covering 37923478 |
| `37923158` | Route RED | `N/A` | `SCHEDULED` | Assigned vehicle 5514 is broadcasting off-schedule with no vehicle covering 37923158 |
| `37920088` | Route CN1 | `N/A` | `SCHEDULED` | Assigned vehicle 1012 is broadcasting off-schedule with no vehicle covering 37920088 |
| `37920794` | Route 15 | `N/A` | `SCHEDULED` | Assigned vehicle 6004 is broadcasting off-schedule with no vehicle covering 37920794 |
| `37921820` | Route GRE | `N/A` | `SCHEDULED` | Assigned vehicle 6429 is broadcasting off-schedule with no vehicle covering 37921820 |
| `37921112` | Route 22 | `N/A` | `SCHEDULED` | Assigned vehicle 6225 is missing from active GPS transponder fleet |
| `37920584` | Route 12 | `N/A` | `SCHEDULED` | Assigned vehicle 5916 is broadcasting off-schedule with no vehicle covering 37920584 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-12 06:30:18` | `14.52%` | `0.0%` | 62 | 70 | `+0.0s` |
| `2026-12-12 05:00:17` | `8.41%` | `100.0%` | 107 | 104 | `+11.4s` |
| `2026-12-12 04:30:18` | `6.54%` | `0.0%` | 107 | 109 | `+0.0s` |
| `2026-12-12 04:00:18` | `9.57%` | `0.0%` | 115 | 111 | `+0.0s` |
| `2026-12-12 03:30:18` | `10.4%` | `0.0%` | 125 | 118 | `+0.0s` |
| `2026-12-12 03:00:17` | `17.29%` | `0.0%` | 133 | 129 | `+0.0s` |
| `2026-12-12 02:30:18` | `11.49%` | `0.0%` | 148 | 140 | `+0.0s` |
| `2026-12-12 02:00:17` | `18.0%` | `0.0%` | 150 | 144 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T06:30:18.416000+00:00`.*
