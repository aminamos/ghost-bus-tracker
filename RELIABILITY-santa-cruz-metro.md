# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Santa Cruz Metro** in **Santa Cruz, CA** (Santa Cruz Metropolitan Area, California).
> **Transit System:** SCMTD | **Location:** Santa Cruz, CA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-14T07:01:19.907000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`27.78%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `18` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `28` | GPS transponders broadcasting valid coordinates |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 5 | 27.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 18** | 2 | 1 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 1** | 3 | 3 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 17** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 35** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 3B** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `199010` | Route 19 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4026010` | Route 19 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `720010` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2380010` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4501010` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:01:19` | `27.78%` | `N/A` | 18 | 28 | `N/A` |
| `2026-12-14 06:31:36` | `33.33%` | `N/A` | 27 | 30 | `N/A` |
| `2026-12-14 06:01:19` | `59.46%` | `N/A` | 37 | 35 | `N/A` |
| `2026-12-14 05:30:41` | `39.58%` | `N/A` | 48 | 39 | `N/A` |
| `2026-12-14 05:01:33` | `49.02%` | `N/A` | 51 | 42 | `N/A` |
| `2026-12-14 04:31:34` | `40.0%` | `N/A` | 65 | 43 | `N/A` |
| `2026-12-14 04:00:39` | `52.7%` | `N/A` | 74 | 46 | `N/A` |
| `2026-12-14 03:31:21` | `50.65%` | `N/A` | 78 | 46 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:01:19.907000+00:00`.*
