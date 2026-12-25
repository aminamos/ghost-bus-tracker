# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Southwest Ohio Regional Transit Authority** in **Cincinnati, OH** (Cincinnati Metropolitan Area, Ohio).
> **Transit System:** Metro | **Location:** Cincinnati, OH | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-25T07:00:25.495000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`8.57%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `35` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `20` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `3` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 3 | 8.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 78** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 51** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 43** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 17** | 6 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 4** | 5 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 19** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 33** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `2294493` | Route 78 | `N/A` | `SCHEDULED` | Assigned vehicle 2358 is broadcasting off-schedule with no vehicle covering 2294493 |
| `2294810` | Route 51 | `N/A` | `SCHEDULED` | Assigned vehicle 2431 is broadcasting off-schedule with no vehicle covering 2294810 |
| `2294033` | Route 43 | `N/A` | `SCHEDULED` | Assigned vehicle 2508 is broadcasting off-schedule with no vehicle covering 2294033 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:25` | `8.57%` | `N/A` | 35 | 20 | `N/A` |
| `2026-12-25 06:30:19` | `9.3%` | `N/A` | 43 | 26 | `N/A` |
| `2026-12-25 06:00:19` | `11.76%` | `N/A` | 51 | 33 | `N/A` |
| `2026-12-25 05:30:21` | `8.0%` | `N/A` | 75 | 48 | `N/A` |
| `2026-12-25 05:00:34` | `15.12%` | `N/A` | 86 | 56 | `N/A` |
| `2026-12-25 04:30:19` | `11.54%` | `N/A` | 104 | 61 | `N/A` |
| `2026-12-25 04:00:19` | `9.92%` | `N/A` | 121 | 74 | `N/A` |
| `2026-12-25 03:00:20` | `8.19%` | `50.0%` | 171 | 105 | `+240.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:25.495000+00:00`.*
