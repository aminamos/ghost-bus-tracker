# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Grand River Transit** in **Kitchener, ON** (Waterloo Region, Ontario).
> **Transit System:** Grand River Transit | **Location:** Kitchener, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:46.614000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`50.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `100` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `48` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `48` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 48 | 48.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 55** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 9** | 3 | 1 | 2 | **`66.67%`** | `0.0%` | `N/A` |
| **Route 19** | 3 | 1 | 2 | **`66.67%`** | `0.0%` | `N/A` |
| **Route 205** | 5 | 2 | 3 | **`60.0%`** | `0.0%` | `N/A` |
| **Route 12** | 6 | 3 | 3 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 7** | 6 | 3 | 3 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 204** | 6 | 3 | 3 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 202** | 6 | 3 | 3 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 302** | 6 | 3 | 3 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 8** | 6 | 3 | 3 | **`50.0%`** | `0.0%` | `N/A` |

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
| `4001081` | Route 9 | `23:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4001762` | Route 20 | `23:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4000665` | Route 58 | `23:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4001875` | Route 13 | `23:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4000664` | Route 56 | `23:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4001097` | Route 9 | `23:16:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4001492` | Route 205 | `23:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4001491` | Route 205 | `23:26:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4001923` | Route 12 | `23:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4001526` | Route 205 | `23:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4000555` | Route 50 | `23:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4001221` | Route 7 | `23:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4001858` | Route 16 | `23:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4000801` | Route 55 | `23:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4000886` | Route 51 | `23:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:46` | `50.0%` | `N/A` | 100 | 48 | `N/A` |
| `2026-12-25 06:30:52` | `50.0%` | `N/A` | 100 | 48 | `N/A` |
| `2026-12-25 06:00:43` | `50.0%` | `N/A` | 100 | 48 | `N/A` |
| `2026-12-25 05:30:47` | `50.0%` | `N/A` | 100 | 48 | `N/A` |
| `2026-12-25 05:01:53` | `50.0%` | `N/A` | 100 | 48 | `N/A` |
| `2026-12-25 04:30:50` | `50.0%` | `N/A` | 100 | 48 | `N/A` |
| `2026-12-25 04:00:37` | `50.0%` | `N/A` | 100 | 48 | `N/A` |
| `2026-12-25 03:30:46` | `50.0%` | `N/A` | 100 | 48 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:46.614000+00:00`.*
