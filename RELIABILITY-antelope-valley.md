# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Antelope Valley Transit Authority** in **Lancaster, CA** (Antelope Valley, California).
> **Transit System:** AVTA | **Location:** Lancaster, CA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-23T07:00:47.914000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`54.55%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `11` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `5` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `6` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+1.4s` (`+0.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 5 | 45.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 6 | 54.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 1** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+0.1 min` |
| **Route 11** | 3 | 2 | 1 | **`33.33%`** | `100.0%` | `+0.0 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | `+0.1 min (+3.0s)` | `+0.1 min (+6s)` | 2 | `100.0%` |
| **Route 11** | `+0.0 min (+0.5s)` | `+0.0 min (+1s)` | 2 | `100.0%` |
| **Route 12** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |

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
| `t86B-b138A-sl1D` | Route 50 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t898-b2BD-sl1D` | Route 7 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t898-b44F-sl1D` | Route 11 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t898-b6A-sl1D` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t8A2-b13ED-sl1D` | Route 51 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t91A-b6A-sl1D` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:47` | `54.55%` | `100.0%` | 11 | 5 | `+1.4s` |
| `2026-12-23 06:31:50` | `28.57%` | `93.33%` | 21 | 11 | `+23.3s` |
| `2026-12-23 06:00:38` | `0.0%` | `96.43%` | 28 | 17 | `+60.4s` |
| `2026-12-23 05:30:36` | `10.0%` | `91.67%` | 40 | 17 | `+54.2s` |
| `2026-12-23 05:01:36` | `10.42%` | `95.24%` | 48 | 18 | `+56.0s` |
| `2026-12-23 04:30:40` | `12.28%` | `88.89%` | 61 | 20 | `+95.5s` |
| `2026-12-23 04:01:26` | `8.82%` | `91.04%` | 73 | 23 | `+73.4s` |
| `2026-12-23 03:30:37` | `23.61%` | `92.65%` | 85 | 22 | `+53.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:47.914000+00:00`.*
