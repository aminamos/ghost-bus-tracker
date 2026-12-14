# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Southwest Ohio Regional Transit Authority** in **Cincinnati, OH** (Cincinnati Metropolitan Area, Ohio).
> **Transit System:** Metro | **Location:** Cincinnati, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-14T07:00:33.936000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`20.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `30` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `18` | GPS transponders broadcasting valid coordinates |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 6 | 20.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 33** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 19** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 17** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 78** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 43** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 4** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 51** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `2275882` | Route 17 | `N/A` | `SCHEDULED` | Assigned vehicle 2374 is broadcasting off-schedule with no vehicle covering 2275882 |
| `2275400` | Route 33 | `N/A` | `SCHEDULED` | Assigned vehicle 2438 is broadcasting off-schedule with no vehicle covering 2275400 |
| `2277925` | Route 43 | `N/A` | `SCHEDULED` | Assigned vehicle 2461 is broadcasting off-schedule with no vehicle covering 2277925 |
| `2278057` | Route 4 | `N/A` | `SCHEDULED` | Assigned vehicle 2486 is broadcasting off-schedule with no vehicle covering 2278057 |
| `2275511` | Route 19 | `N/A` | `SCHEDULED` | Assigned vehicle 2493 is broadcasting off-schedule with no vehicle covering 2275511 |
| `2277773` | Route 78 | `N/A` | `SCHEDULED` | Assigned vehicle 2543 is broadcasting off-schedule with no vehicle covering 2277773 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:00:33` | `20.0%` | `N/A` | 30 | 18 | `N/A` |
| `2026-12-14 06:30:48` | `8.57%` | `N/A` | 35 | 20 | `N/A` |
| `2026-12-14 06:00:33` | `10.26%` | `N/A` | 39 | 25 | `N/A` |
| `2026-12-14 05:30:23` | `1.79%` | `N/A` | 56 | 36 | `N/A` |
| `2026-12-14 05:00:48` | `11.27%` | `N/A` | 72 | 44 | `N/A` |
| `2026-12-14 04:30:48` | `9.09%` | `N/A` | 90 | 55 | `N/A` |
| `2026-12-14 04:00:19` | `10.2%` | `N/A` | 101 | 58 | `N/A` |
| `2026-12-14 03:30:34` | `8.93%` | `N/A` | 116 | 64 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:00:33.936000+00:00`.*
