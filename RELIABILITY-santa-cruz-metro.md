# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Santa Cruz Metro** in **Santa Cruz, CA** (Santa Cruz Metropolitan Area, California).
> **Transit System:** SCMTD | **Location:** Santa Cruz, CA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:42.485000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`91.3%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `23` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `13` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `21` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 21 | 91.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 18** | 4 | 0 | 4 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 1** | 4 | 0 | 4 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 35** | 4 | 0 | 4 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 19** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 3B** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 2N** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 2** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 17** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `2659080` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `806080` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `1419080` | Route 19 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `847080` | Route 35 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2577080` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30080` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `14080` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `1708080` | Route 3B | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `997080` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `1162080` | Route 35 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `1704080` | Route 3A | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `1546080` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `354080` | Route 35 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2714080` | Route 2N | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `1098080` | Route 2 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:42` | `91.3%` | `N/A` | 23 | 13 | `N/A` |
| `2026-12-25 06:30:49` | `93.94%` | `N/A` | 33 | 26 | `N/A` |
| `2026-12-25 06:00:35` | `97.3%` | `N/A` | 37 | 31 | `N/A` |
| `2026-12-25 05:30:39` | `91.3%` | `N/A` | 46 | 32 | `N/A` |
| `2026-12-25 05:01:20` | `83.64%` | `N/A` | 55 | 40 | `N/A` |
| `2026-12-25 04:30:35` | `55.38%` | `N/A` | 65 | 48 | `N/A` |
| `2026-12-25 04:00:35` | `40.79%` | `N/A` | 76 | 55 | `N/A` |
| `2026-12-25 03:30:37` | `45.56%` | `33.33%` | 90 | 57 | `+89.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:42.485000+00:00`.*
