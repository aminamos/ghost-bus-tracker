# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Antelope Valley Transit Authority** in **Lancaster, CA** (Antelope Valley, California).
> **Transit System:** AVTA | **Location:** Lancaster, CA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:41.969000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`36.36%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`85.71%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `11` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `6` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `4` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+50.1s` (`+0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 6 | 54.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 9.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 4 | 36.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 11** | 3 | 1 | 2 | **`66.67%`** | `100.0%` | `+0.0s` |
| **Route 1** | 4 | 3 | 0 | **`0.0%`** | `100.0%` | `-5.2s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 51** | `+6.2 min (+372.0s)` | `+6.2 min (+372s)` | 1 | `0.0%` |
| **Route 11** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 12** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 1** | `-0.1 min (-5.2s)` | `+0.0 min (+0s)` | 3 | `100.0%` |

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
| `t86B-b138A-sl1C` | Route 50 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t898-b2BD-sl1C` | Route 7 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t898-b44F-sl1C` | Route 11 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t8C5-b451-sl1C` | Route 11 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:41` | `36.36%` | `85.71%` | 11 | 6 | `+50.1s` |
| `2026-12-25 06:30:49` | `38.1%` | `84.62%` | 21 | 10 | `+69.6s` |
| `2026-12-25 06:00:36` | `15.38%` | `100.0%` | 26 | 15 | `+22.6s` |
| `2026-12-25 05:30:39` | `22.5%` | `96.77%` | 40 | 15 | `+12.4s` |
| `2026-12-25 05:01:20` | `23.91%` | `100.0%` | 46 | 16 | `+11.7s` |
| `2026-12-25 04:30:35` | `21.43%` | `95.83%` | 60 | 17 | `+22.3s` |
| `2026-12-25 04:00:35` | `25.0%` | `91.07%` | 73 | 18 | `+47.1s` |
| `2026-12-25 03:30:37` | `22.22%` | `94.2%` | 85 | 24 | `+58.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:41.969000+00:00`.*
