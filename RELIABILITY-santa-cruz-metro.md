# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Santa Cruz Metro** in **Santa Cruz, CA** (Santa Cruz Metropolitan Area, California).
> **Transit System:** SCMTD | **Location:** Santa Cruz, CA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-23T07:00:47.838000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`20.83%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `24` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `30` | GPS transponders broadcasting valid coordinates |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 5 | 20.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 18** | 4 | 2 | 3 | **`75.0%`** | `0.0%` | `N/A` |
| **Route 2** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 1** | 5 | 3 | 1 | **`20.0%`** | `0.0%` | `N/A` |
| **Route 19** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 35** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 3B** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 17** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 2N** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |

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
| `2577080` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `14080` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `997080` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `1098080` | Route 2 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `1263080` | Route 18 | `N/A` | `SCHEDULED` | Assigned vehicle 2924 is broadcasting off-schedule with no vehicle covering 1263080 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:47` | `20.83%` | `N/A` | 24 | 30 | `N/A` |
| `2026-12-23 06:31:50` | `33.33%` | `N/A` | 33 | 28 | `N/A` |
| `2026-12-23 06:00:38` | `44.74%` | `N/A` | 38 | 41 | `N/A` |
| `2026-12-23 05:30:35` | `51.06%` | `N/A` | 47 | 48 | `N/A` |
| `2026-12-23 05:01:36` | `36.84%` | `N/A` | 57 | 49 | `N/A` |
| `2026-12-23 04:30:40` | `38.24%` | `N/A` | 68 | 51 | `N/A` |
| `2026-12-23 04:01:26` | `47.44%` | `N/A` | 78 | 60 | `N/A` |
| `2026-12-23 03:30:37` | `50.0%` | `N/A` | 90 | 65 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:47.838000+00:00`.*
