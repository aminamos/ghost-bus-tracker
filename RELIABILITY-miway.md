# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-14T07:00:50.297000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`48.15%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `495` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `13` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `13` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-94.0s` (`-1.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-94.0s` (`-1.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 0.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 13 | 2.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 2** | 117 | 0 | 5 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 17** | 74 | 1 | 4 | **`66.67%`** | `0.0%` | `N/A` |
| **Route 1** | 89 | 4 | 4 | **`50.0%`** | `0.0%` | `-94.0s` |
| **Route 61** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 26** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 8** | 33 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 23** | 49 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 103** | 57 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 101** | 68 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | `-1.6 min (-94.0s)` | `-1.6 min (-94s)` | 4 | `0.0%` |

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
| `30799680` | Route 2 | `03:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30799713` | Route 2 | `02:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30799706` | Route 17 | `03:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30799693` | Route 2 | `03:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30799681` | Route 17 | `03:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30799718` | Route 17 | `03:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30799708` | Route 2 | `02:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30799717` | Route 17 | `02:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30799714` | Route 2 | `03:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30726895` | Route 1 | `02:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30726896` | Route 1 | `03:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30726897` | Route 1 | `03:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30726898` | Route 1 | `04:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:00:50` | `48.15%` | `0.0%` | 495 | 13 | `-94.0s` |
| `2026-12-14 06:00:50` | `27.03%` | `66.67%` | 511 | 27 | `-15.7s` |
| `2026-12-14 05:30:39` | `6.82%` | `60.0%` | 44 | 41 | `-16.2s` |
| `2026-12-14 04:00:34` | `13.33%` | `50.0%` | 91 | 78 | `-32.8s` |
| `2026-12-14 03:30:51` | `13.21%` | `69.23%` | 109 | 91 | `-29.1s` |
| `2026-12-14 03:00:40` | `14.29%` | `66.67%` | 125 | 102 | `-40.3s` |
| `2026-12-14 02:30:40` | `13.43%` | `66.67%` | 144 | 114 | `-12.5s` |
| `2026-12-14 01:30:43` | `15.69%` | `45.58%` | 171 | 128 | `-80.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:00:50.297000+00:00`.*
