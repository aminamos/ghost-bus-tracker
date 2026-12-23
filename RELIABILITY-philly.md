# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Southeastern Pennsylvania Transportation Authority** in **Philadelphia, PA** (Greater Philadelphia / Delaware Valley, Pennsylvania).
> **Transit System:** SEPTA | **Location:** Philadelphia, PA | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-23T07:00:18.479000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`4.65%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1670` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `665` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `8` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 8 | 0.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 44 | 2.6% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 68** | 6 | 2 | 4 | **`66.67%`** | `0.0%` | `N/A` |
| **Route 71** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 63** | 96 | 3 | 2 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 108** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 37** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 23** | 112 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 18** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 2** | 66 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route K** | 3 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 31** | 89 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `997022` | Route 71 | `25:38:00` | `SCHEDULED` | Assigned vehicle 3335 is missing from active GPS transponder fleet |
| `2661` | Route 63 | `02:32:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `3029` | Route 68 | `02:35:00` | `SCHEDULED` | Assigned vehicle block_7851_schedBasedVehicle is missing from active GPS transponder fleet |
| `957309` | Route 108 | `02:40:00` | `SCHEDULED` | Assigned vehicle block_4355_schedBasedVehicle is missing from active GPS transponder fleet |
| `3033` | Route 68 | `02:55:00` | `SCHEDULED` | Assigned vehicle block_7852_schedBasedVehicle is missing from active GPS transponder fleet |
| `2753` | Route 63 | `03:18:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `3031` | Route 68 | `03:25:00` | `SCHEDULED` | Assigned vehicle block_7851_schedBasedVehicle is missing from active GPS transponder fleet |
| `3034` | Route 68 | `03:45:00` | `SCHEDULED` | Assigned vehicle block_7852_schedBasedVehicle is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:18` | `4.65%` | `N/A` | 1670 | 665 | `N/A` |
| `2026-12-23 06:30:18` | `8.26%` | `N/A` | 1714 | 660 | `N/A` |
| `2026-12-23 06:00:18` | `15.87%` | `N/A` | 1750 | 692 | `N/A` |
| `2026-12-23 05:30:17` | `16.94%` | `N/A` | 1784 | 702 | `N/A` |
| `2026-12-23 05:00:19` | `13.35%` | `N/A` | 1812 | 716 | `N/A` |
| `2026-12-23 04:30:17` | `3.18%` | `N/A` | 1841 | 749 | `N/A` |
| `2026-12-23 04:00:18` | `0.24%` | `N/A` | 1878 | 768 | `N/A` |
| `2026-12-23 03:30:17` | `0.68%` | `N/A` | 1909 | 810 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:18.479000+00:00`.*
