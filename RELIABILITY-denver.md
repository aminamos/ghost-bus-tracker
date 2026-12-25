# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Regional Transportation District** in **Denver, CO** (Denver Metropolitan Area, Colorado).
> **Transit System:** RTD | **Location:** Denver, CO | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:21.934000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`34.23%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `149` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `185` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `51` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 51 | 34.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 3** | 3 | 0 | 3 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 133** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 30** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 7** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 83L** | 3 | 2 | 2 | **`66.67%`** | `0.0%` | `N/A` |
| **Route FREE** | 3 | 1 | 2 | **`66.67%`** | `0.0%` | `N/A` |
| **Route SKIP** | 3 | 1 | 2 | **`66.67%`** | `0.0%` | `N/A` |
| **Route 16** | 5 | 3 | 3 | **`60.0%`** | `0.0%` | `N/A` |
| **Route 40** | 5 | 2 | 3 | **`60.0%`** | `0.0%` | `N/A` |
| **Route A** | 6 | 3 | 3 | **`50.0%`** | `0.0%` | `N/A` |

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
| `116031373` | Route 0 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116031453` | Route 0 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116031717` | Route 0B | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116035251` | Route 105 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116037391` | Route 12 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116037983` | Route 121 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116038441` | Route 133 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116038504` | Route 133 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116039306` | Route 15 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116039308` | Route 15 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116039313` | Route 15 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116039959` | Route 15L | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116040482` | Route 16 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116040483` | Route 16 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `116040544` | Route 16 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:21` | `34.23%` | `N/A` | 149 | 185 | `N/A` |
| `2026-12-25 06:30:18` | `38.68%` | `N/A` | 212 | 213 | `N/A` |
| `2026-12-25 06:00:18` | `38.49%` | `N/A` | 252 | 241 | `N/A` |
| `2026-12-25 05:30:19` | `39.15%` | `N/A` | 281 | 271 | `N/A` |
| `2026-12-25 05:00:20` | `38.13%` | `N/A` | 299 | 296 | `N/A` |
| `2026-12-25 04:30:18` | `37.05%` | `N/A` | 332 | 319 | `N/A` |
| `2026-12-25 04:00:18` | `38.67%` | `N/A` | 363 | 324 | `N/A` |
| `2026-12-25 03:30:18` | `36.36%` | `N/A` | 375 | 349 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:21.934000+00:00`.*
