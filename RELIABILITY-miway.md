# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-07T07:00:18.478000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`97.31%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `558` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `13` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `543` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-168.0s` (`-2.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-168.0s` (`-2.8 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 0.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 543 | 97.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 2** | 117 | 0 | 117 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 101** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 90** | 63 | 0 | 63 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 57 | 0 | 57 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 23** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 17** | 74 | 1 | 72 | **`97.3%`** | `0.0%` | `+0.0s` |
| **Route 1** | 89 | 4 | 84 | **`94.38%`** | `0.0%` | `-168.0s` |
| **Route 26** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| *All active tracked routes currently operating within nominal bounds* | - | - | - | - |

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
| `30730458` | Route 23 | `14:54:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800291` | Route 23 | `25:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800292` | Route 23 | `24:32:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800280` | Route 23 | `26:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800282` | Route 23 | `25:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800283` | Route 23 | `23:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800962` | Route 90 | `18:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800967` | Route 90 | `18:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800971` | Route 90 | `17:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800970` | Route 90 | `17:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800968` | Route 90 | `16:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800969` | Route 90 | `16:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800966` | Route 90 | `15:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800974` | Route 90 | `14:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801007` | Route 90 | `17:44:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-07 07:00:18` | `97.31%` | `0.0%` | 558 | 13 | `-168.0s` |
| `2026-12-07 06:30:24` | `96.98%` | `50.0%` | 563 | 17 | `-85.0s` |
| `2026-12-07 06:00:20` | `95.13%` | `66.67%` | 575 | 28 | `+239.0s` |
| `2026-12-07 05:30:17` | `6.52%` | `40.0%` | 46 | 43 | `-90.6s` |
| `2026-12-07 05:00:24` | `9.52%` | `60.0%` | 63 | 57 | `-23.8s` |
| `2026-12-07 04:30:20` | `12.0%` | `57.14%` | 75 | 65 | `-70.7s` |
| `2026-12-07 04:00:18` | `14.44%` | `42.86%` | 90 | 77 | `-22.4s` |
| `2026-12-07 03:30:17` | `15.32%` | `50.0%` | 111 | 93 | `-66.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-07T07:00:18.478000+00:00`.*
