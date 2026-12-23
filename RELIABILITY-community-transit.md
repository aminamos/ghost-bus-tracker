# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Community Transit** in **Snohomish County, WA** (Snohomish County, Washington).
> **Transit System:** Community Transit | **Location:** Snohomish County, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-23T07:00:52.864000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`34.78%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `46` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `30` | GPS transponders broadcasting valid coordinates |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 16 | 34.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 512** | 5 | 1 | 4 | **`80.0%`** | `0.0%` | `N/A` |
| **Route 117** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 702** | 5 | 3 | 2 | **`40.0%`** | `0.0%` | `N/A` |
| **Route 701** | 14 | 9 | 5 | **`35.71%`** | `0.0%` | `N/A` |
| **Route 703** | 9 | 6 | 3 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 103** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 101** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 166** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `17090458__H:123:0:Weekday:1:26SEP:62029:12345` | Route 103 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090518__H:123:0:Weekday:1:26SEP:42032:12345` | Route 117 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091216__H:123:0:Weekday:1:26SEP:52059:12345` | Route 512 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091217__H:123:0:Weekday:1:26SEP:52060:12345` | Route 512 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091286__H:123:0:Weekday:1:26SEP:52055:12345` | Route 512 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091287__H:123:0:Weekday:1:26SEP:52059:12345` | Route 512 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090289__H:123:0:Weekday:1:26SEP:72051:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090486__H:123:0:Weekday:1:26SEP:72043:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090487__H:123:0:Weekday:1:26SEP:72006:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090488__H:123:0:Weekday:1:26SEP:72032:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091066__H:123:0:Weekday:1:26SEP:72038:12345` | Route 701 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091056__H:123:0:Weekday:1:26SEP:72050:12345` | Route 702 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17091058__H:123:0:Weekday:1:26SEP:72047:12345` | Route 702 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090648__H:123:0:Weekday:1:26SEP:72045:12345` | Route 703 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `17090774__H:123:0:Weekday:1:26SEP:72039:12345` | Route 703 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:52` | `34.78%` | `N/A` | 46 | 30 | `N/A` |
| `2026-12-23 06:32:07` | `36.49%` | `N/A` | 74 | 47 | `N/A` |
| `2026-12-23 06:00:44` | `N/A` | `N/A` | 9 | 0 | `N/A` |
| `2026-12-23 05:30:37` | `43.8%` | `N/A` | 273 | 68 | `N/A` |
| `2026-12-23 05:01:53` | `45.67%` | `N/A` | 280 | 69 | `N/A` |
| `2026-12-23 04:30:41` | `44.83%` | `N/A` | 301 | 80 | `N/A` |
| `2026-12-23 04:01:42` | `42.28%` | `N/A` | 304 | 86 | `N/A` |
| `2026-12-23 03:30:39` | `42.86%` | `N/A` | 392 | 96 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:52.864000+00:00`.*
