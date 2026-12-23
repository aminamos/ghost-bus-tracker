# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Milwaukee County Transit System** in **Milwaukee, WI** (Milwaukee Metropolitan Area, Wisconsin).
> **Transit System:** MCTS | **Location:** Milwaukee, WI | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-23T07:00:36.365000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`13.51%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `37` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `41` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `5` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 5 | 13.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route RED** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 15** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 66** | 3 | 3 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route CN1** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `N/A` |
| **Route 30** | 6 | 5 | 1 | **`16.67%`** | `0.0%` | `N/A` |
| **Route BLU** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 19** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route GRE** | 6 | 5 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `37929495` | Route 30 | `N/A` | `SCHEDULED` | Assigned vehicle 6108 is broadcasting off-schedule with no vehicle covering 37929495 |
| `37920089` | Route CN1 | `N/A` | `SCHEDULED` | Assigned vehicle 1003 is broadcasting off-schedule with no vehicle covering 37920089 |
| `37923279` | Route RED | `N/A` | `SCHEDULED` | Assigned vehicle 5923 is broadcasting off-schedule with no vehicle covering 37923279 |
| `37920821` | Route 15 | `N/A` | `SCHEDULED` | Assigned vehicle 6521 is broadcasting off-schedule with no vehicle covering 37920821 |
| `37932407` | Route 66 | `N/A` | `SCHEDULED` | Assigned vehicle 6207 is broadcasting off-schedule with no vehicle covering 37932407 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:36` | `13.51%` | `N/A` | 37 | 41 | `N/A` |
| `2026-12-23 06:00:36` | `7.37%` | `N/A` | 95 | 86 | `N/A` |
| `2026-12-23 05:30:34` | `11.01%` | `N/A` | 109 | 96 | `N/A` |
| `2026-12-23 04:30:35` | `10.0%` | `N/A` | 122 | 107 | `N/A` |
| `2026-12-23 03:30:36` | `8.76%` | `N/A` | 139 | 117 | `N/A` |
| `2026-12-23 03:00:38` | `10.14%` | `N/A` | 152 | 127 | `N/A` |
| `2026-12-23 02:30:39` | `11.32%` | `N/A` | 163 | 137 | `N/A` |
| `2026-12-23 01:00:37` | `10.93%` | `N/A` | 183 | 157 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:36.365000+00:00`.*
