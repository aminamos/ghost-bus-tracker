# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Milwaukee County Transit System** in **Milwaukee, WI** (Milwaukee Metropolitan Area, Wisconsin).
> **Transit System:** MCTS | **Location:** Milwaukee, WI | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-14T05:30:39.443000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`8.33%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `77` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `73` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `6` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 6 | 7.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 5 | 6.5% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 12** | 3 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 22** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 30** | 4 | 4 | 1 | **`25.0%`** | `0.0%` | `N/A` |
| **Route 80** | 5 | 4 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 63** | 3 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route CN1** | 5 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 21** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 73** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 35** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 19** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `37919174` | Route 60 | `N/A` | `SCHEDULED` | Assigned vehicle 6406 is broadcasting off-schedule with no vehicle covering 37919174 |
| `37917014` | Route 12 | `N/A` | `SCHEDULED` | Assigned vehicle 5803 is broadcasting off-schedule with no vehicle covering 37917014 |
| `37917486` | Route 30 | `N/A` | `SCHEDULED` | Assigned vehicle 5910 is broadcasting off-schedule with no vehicle covering 37917486 |
| `37928858` | Route 11 | `N/A` | `SCHEDULED` | Assigned vehicle 5906 is broadcasting off-schedule with no vehicle covering 37928858 |
| `37935267` | Route 80 | `N/A` | `SCHEDULED` | Assigned vehicle 5610 is broadcasting off-schedule with no vehicle covering 37935267 |
| `37917326` | Route 22 | `N/A` | `SCHEDULED` | Assigned vehicle 5522 is broadcasting off-schedule with no vehicle covering 37917326 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 05:30:39` | `8.33%` | `N/A` | 77 | 73 | `N/A` |
| `2026-12-14 04:00:34` | `12.12%` | `N/A` | 103 | 84 | `N/A` |
| `2026-12-14 03:00:40` | `16.04%` | `N/A` | 112 | 93 | `N/A` |
| `2026-12-14 02:30:40` | `10.38%` | `N/A` | 113 | 96 | `N/A` |
| `2026-12-14 01:30:36` | `13.51%` | `N/A` | 112 | 103 | `N/A` |
| `2026-12-14 00:00:38` | `16.67%` | `N/A` | 129 | 123 | `N/A` |
| `2026-12-13 23:30:36` | `11.72%` | `N/A` | 148 | 128 | `N/A` |
| `2026-12-13 22:00:37` | `9.49%` | `N/A` | 163 | 134 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T05:30:39.443000+00:00`.*
