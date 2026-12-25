# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Community Transit** in **Snohomish County, WA** (Snohomish County, Washington).
> **Transit System:** Community Transit | **Location:** Snohomish County, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:44.986000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`34.04%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `47` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `31` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `16` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 16 | 34.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 512** | 5 | 2 | 3 | **`60.0%`** | `0.0%` | `N/A` |
| **Route 117** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 701** | 14 | 9 | 5 | **`35.71%`** | `0.0%` | `N/A` |
| **Route 703** | 9 | 6 | 3 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 101** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 103** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 702** | 5 | 4 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 166** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `17090547__H:123:0:Weekday:1:26SEP:42073:12345` | Route 101 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090458__H:123:0:Weekday:1:26SEP:62029:12345` | Route 103 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090518__H:123:0:Weekday:1:26SEP:42032:12345` | Route 117 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091217__H:123:0:Weekday:1:26SEP:52060:12345` | Route 512 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091286__H:123:0:Weekday:1:26SEP:52055:12345` | Route 512 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091287__H:123:0:Weekday:1:26SEP:52059:12345` | Route 512 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091528__H:123:0:Weekday:1:26SEP:52053:12345` | Route 535 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090289__H:123:0:Weekday:1:26SEP:72051:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090486__H:123:0:Weekday:1:26SEP:72043:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090487__H:123:0:Weekday:1:26SEP:72006:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090488__H:123:0:Weekday:1:26SEP:72032:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091066__H:123:0:Weekday:1:26SEP:72038:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091058__H:123:0:Weekday:1:26SEP:72047:12345` | Route 702 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090648__H:123:0:Weekday:1:26SEP:72045:12345` | Route 703 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090774__H:123:0:Weekday:1:26SEP:72039:12345` | Route 703 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:44` | `34.04%` | `N/A` | 47 | 31 | `N/A` |
| `2026-12-25 06:30:50` | `36.84%` | `N/A` | 76 | 48 | `N/A` |
| `2026-12-25 06:00:42` | `35.42%` | `N/A` | 96 | 62 | `N/A` |
| `2026-12-25 05:30:43` | `42.28%` | `N/A` | 128 | 71 | `N/A` |
| `2026-12-25 05:01:36` | `45.45%` | `N/A` | 138 | 72 | `N/A` |
| `2026-12-25 04:30:36` | `43.24%` | `N/A` | 162 | 84 | `N/A` |
| `2026-12-25 04:00:36` | `39.86%` | `66.67%` | 161 | 89 | `-86.3s` |
| `2026-12-25 03:30:44` | `42.94%` | `77.78%` | 183 | 97 | `+53.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:44.986000+00:00`.*
