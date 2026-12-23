# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Southwest Ohio Regional Transit Authority** in **Cincinnati, OH** (Cincinnati Metropolitan Area, Ohio).
> **Transit System:** Metro | **Location:** Cincinnati, OH | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-23T07:00:20.791000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`14.71%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `34` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `20` | GPS transponders broadcasting valid coordinates |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 5 | 14.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 33** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 43** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 51** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 78** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 17** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 19** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 4** | 6 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `2294810` | Route 51 | `N/A` | `SCHEDULED` | Assigned vehicle 2422 is broadcasting off-schedule with no vehicle covering 2294810 |
| `2294493` | Route 78 | `N/A` | `SCHEDULED` | Assigned vehicle 2427 is broadcasting off-schedule with no vehicle covering 2294493 |
| `2299755` | Route 33 | `N/A` | `SCHEDULED` | Assigned vehicle 2449 is broadcasting off-schedule with no vehicle covering 2299755 |
| `2300640` | Route 17 | `N/A` | `SCHEDULED` | Assigned vehicle 2496 is broadcasting off-schedule with no vehicle covering 2300640 |
| `2294033` | Route 43 | `N/A` | `SCHEDULED` | Assigned vehicle 2546 is broadcasting off-schedule with no vehicle covering 2294033 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:20` | `14.71%` | `N/A` | 34 | 20 | `N/A` |
| `2026-12-23 06:30:48` | `7.32%` | `N/A` | 41 | 25 | `N/A` |
| `2026-12-23 06:00:21` | `9.43%` | `N/A` | 53 | 34 | `N/A` |
| `2026-12-23 05:30:19` | `7.79%` | `N/A` | 77 | 50 | `N/A` |
| `2026-12-23 05:00:48` | `9.89%` | `N/A` | 91 | 57 | `N/A` |
| `2026-12-23 04:30:19` | `10.28%` | `N/A` | 107 | 63 | `N/A` |
| `2026-12-23 04:00:34` | `7.2%` | `N/A` | 125 | 74 | `N/A` |
| `2026-12-23 03:30:20` | `12.23%` | `N/A` | 139 | 88 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:20.791000+00:00`.*
