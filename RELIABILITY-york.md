# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-04T07:00:20.292000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`8.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`91.3%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `25` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `15` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+75.2s` (`+1.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 21 | 84.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 4.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 4.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 2 | 8.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 9899** | 5 | 4 | 1 | **`20.0%`** | `75.0%` | `+4.4 min` |
| **Route 20** | 7 | 4 | 1 | **`14.29%`** | `100.0%` | `+0.6 min` |
| **Route 77** | 6 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.2 min` |
| **Route 107** | 6 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.3 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+4.4 min (+266.2s)` | `+13.5 min (+811s)` | 4 | `75.0%` |
| **Route 77** | `+1.2 min (+74.5s)` | `+2.8 min (+169s)` | 4 | `100.0%` |
| **Route 20** | `+0.6 min (+35.2s)` | `+3.8 min (+225s)` | 4 | `100.0%` |
| **Route 107** | `+0.3 min (+18.3s)` | `+1.9 min (+113s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | ~17.5m | ~17.5m | **`+0.0 min`** | `69.6 / 100` |
| **Route 20** | ~11.0m | ~11.0m | **`+0.0 min`** | `87.1 / 100` |
| **Route 77** | ~10.0m | ~10.0m | **`+0.0 min`** | `88.7 / 100` |
| **Route 107** | ~6.0m | ~6.0m | **`+0.0 min`** | `88.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2022519` | Route 9899 | `01:55:00` | `SCHEDULED` | Assigned vehicle M1410 is broadcasting off-schedule with no vehicle covering 2022519 |
| `2024938` | Route 20 | `02:03:00` | `SCHEDULED` | Assigned vehicle C1824 is broadcasting off-schedule with no vehicle covering 2024938 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-04 07:00:20` | `8.0%` | `91.3%` | 25 | 15 | `+75.2s` |
| `2026-12-04 06:30:20` | `2.94%` | `78.79%` | 34 | 19 | `+69.2s` |
| `2026-12-04 06:00:17` | `4.44%` | `81.4%` | 45 | 28 | `+142.6s` |
| `2026-12-04 05:30:21` | `8.82%` | `90.32%` | 68 | 45 | `+82.6s` |
| `2026-12-04 05:00:18` | `10.42%` | `83.72%` | 96 | 61 | `+107.0s` |
| `2026-12-04 04:30:17` | `8.0%` | `82.61%` | 125 | 74 | `+108.0s` |
| `2026-12-04 04:00:17` | `9.09%` | `87.86%` | 154 | 85 | `+62.4s` |
| `2026-12-04 03:30:21` | `6.63%` | `91.72%` | 181 | 98 | `+78.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T07:00:20.292000+00:00`.*
