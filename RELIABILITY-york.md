# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-03T07:00:26.023000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`16.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`95.24%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `25` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `15` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `4` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+48.8s` (`+0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 20 | 80.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 4.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 4 | 16.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 7 | 4 | 3 | **`42.86%`** | `100.0%` | `+1.1 min` |
| **Route 9899** | 5 | 4 | 1 | **`20.0%`** | `100.0%` | `+1.3 min` |
| **Route 77** | 6 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.4 min` |
| **Route 107** | 6 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.1 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 77** | `+1.4 min (+83.2s)` | `+3.0 min (+182s)` | 4 | `100.0%` |
| **Route 9899** | `+1.3 min (+79.5s)` | `+3.4 min (+203s)` | 4 | `100.0%` |
| **Route 20** | `+1.1 min (+64.0s)` | `+3.4 min (+201s)` | 4 | `100.0%` |
| **Route 107** | `+0.1 min (+3.7s)` | `+1.0 min (+58s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20** | ~11.0m | ~11.0m | **`+0.0 min`** | `87.5 / 100` |
| **Route 77** | ~10.0m | ~10.0m | **`+0.0 min`** | `87.9 / 100` |
| **Route 9899** | ~17.5m | ~17.5m | **`+0.0 min`** | `92.8 / 100` |
| **Route 107** | ~6.0m | ~6.0m | **`+0.0 min`** | `92.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2024938` | Route 20 | `02:03:00` | `SCHEDULED` | Assigned vehicle C2017 is broadcasting off-schedule with no vehicle covering 2024938 |
| `2025027` | Route 20 | `02:04:00` | `SCHEDULED` | Assigned vehicle C2022 is broadcasting off-schedule with no vehicle covering 2025027 |
| `2024940` | Route 20 | `02:47:00` | `SCHEDULED` | Assigned vehicle C2022 is broadcasting off-schedule with no vehicle covering 2024940 |
| `2022510` | Route 9899 | `01:58:00` | `SCHEDULED` | Assigned vehicle M1401 is broadcasting off-schedule with no vehicle covering 2022510 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-03 07:00:26` | `16.0%` | `95.24%` | 25 | 15 | `+48.8s` |
| `2026-12-03 06:30:18` | `0.0%` | `82.35%` | 34 | 19 | `+91.4s` |
| `2026-12-03 06:00:17` | `2.22%` | `90.91%` | 45 | 29 | `+58.8s` |
| `2026-12-03 05:30:20` | `5.88%` | `85.94%` | 68 | 46 | `+94.7s` |
| `2026-12-03 05:00:20` | `10.42%` | `87.21%` | 96 | 63 | `+73.8s` |
| `2026-12-03 04:30:20` | `8.06%` | `86.84%` | 124 | 74 | `+59.9s` |
| `2026-12-03 04:00:18` | `6.49%` | `88.89%` | 154 | 86 | `+56.5s` |
| `2026-12-03 03:30:20` | `7.73%` | `91.62%` | 181 | 96 | `+53.2s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T07:00:26.023000+00:00`.*
