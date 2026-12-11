# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-10T15:30:19.846000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`2.69%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`84.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `334` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `189` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `9` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+33.1s` (`+0.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 273 | 81.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 36 | 10.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 16 | 4.8% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 9 | 2.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 13** | 6 | 3 | 2 | **`33.33%`** | `75.0%` | `-39.0s` |
| **Route 9002** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `+2.1 min` |
| **Route 2** | 6 | 4 | 1 | **`16.67%`** | `80.0%` | `+0.0 min` |
| **Route 320** | 14 | 6 | 2 | **`14.29%`** | `83.33%` | `-15.9s` |
| **Route 24** | 9 | 5 | 1 | **`11.11%`** | `87.5%` | `+1.0 min` |
| **Route 50** | 10 | 7 | 1 | **`10.0%`** | `77.78%` | `+1.0 min` |
| **Route 88** | 14 | 11 | 1 | **`7.14%`** | `53.85%` | `+1.1 min` |
| **Route 20** | 15 | 9 | 0 | **`0.0%`** | `66.67%` | `-16.7s` |
| **Route 85** | 10 | 6 | 0 | **`0.0%`** | `80.0%` | `+0.9 min` |
| **Route 603** | 10 | 8 | 0 | **`0.0%`** | `90.0%` | `+0.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 98** | `+5.0 min (+302.5s)` | `+11.9 min (+713s)` | 2 | `50.0%` |
| **Route 40** | `+3.9 min (+236.0s)` | `+3.9 min (+236s)` | 1 | `100.0%` |
| **Route 522** | `+2.2 min (+133.0s)` | `+3.9 min (+231s)` | 2 | `100.0%` |
| **Route 605** | `+2.2 min (+131.8s)` | `+6.8 min (+406s)` | 6 | `81.82%` |
| **Route 9002** | `+2.1 min (+128.0s)` | `+6.0 min (+359s)` | 2 | `0.0%` |
| **Route 6** | `+1.6 min (+96.2s)` | `+3.9 min (+235s)` | 2 | `100.0%` |
| **Route 83** | `+1.1 min (+68.4s)` | `+5.1 min (+306s)` | 2 | `80.0%` |
| **Route 88** | `+1.1 min (+65.8s)` | `+7.2 min (+430s)` | 11 | `53.85%` |
| **Route 7** | `+1.1 min (+63.2s)` | `+4.2 min (+253s)` | 3 | `100.0%` |
| **Route 24** | `+1.0 min (+62.4s)` | `+5.2 min (+311s)` | 5 | `87.5%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 98** | ~8.0m | ~8.0m | **`+0.0 min`** | `39.2 / 100` |
| **Route 85** | ~2.0m | ~2.0m | **`+0.0 min`** | `0.0 / 100` |
| **Route 60301** | ~2.0m | ~2.0m | **`+0.0 min`** | `25.0 / 100` |
| **Route 601** | ~8.0m | ~8.0m | **`+0.0 min`** | `68.8 / 100` |
| **Route 88** | ~12.0m | ~12.0m | **`+0.0 min`** | `74.8 / 100` |
| **Route 77** | ~14.0m | ~14.0m | **`+0.0 min`** | `77.9 / 100` |
| **Route 9002** | ~21.5m | ~21.5m | **`+0.0 min`** | `82.1 / 100` |
| **Route 91** | ~6.5m | ~6.5m | **`+0.0 min`** | `68.1 / 100` |
| **Route 605** | ~10.0m | ~10.0m | **`+0.0 min`** | `75.0 / 100` |
| **Route 20** | ~11.0m | ~11.0m | **`+0.0 min`** | `76.7 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2025593` | Route 88 | `10:29:00` | `SCHEDULED` | Assigned vehicle C1507 is broadcasting off-schedule with no vehicle covering 2025593 |
| `2026150` | Route 320 | `10:36:00` | `SCHEDULED` | Assigned vehicle C2007 is broadcasting off-schedule with no vehicle covering 2026150 |
| `2026307` | Route 320 | `11:15:00` | `SCHEDULED` | Assigned vehicle C2007 is broadcasting off-schedule with no vehicle covering 2026307 |
| `2029493` | Route 50 | `10:37:00` | `SCHEDULED` | Assigned vehicle F1810 is broadcasting off-schedule with no vehicle covering 2029493 |
| `2024829` | Route 13 | `10:31:00` | `SCHEDULED` | Assigned vehicle C1825 is broadcasting off-schedule with no vehicle covering 2024829 |
| `2024797` | Route 13 | `11:24:00` | `SCHEDULED` | Assigned vehicle C1825 is broadcasting off-schedule with no vehicle covering 2024797 |
| `2022310` | Route 9002 | `10:40:00` | `SCHEDULED` | Assigned vehicle M2260 is missing from active GPS transponder fleet |
| `2021959` | Route 24 | `10:36:00` | `SCHEDULED` | Assigned vehicle M1023 is broadcasting off-schedule with no vehicle covering 2021959 |
| `2021459` | Route 2 | `10:41:00` | `SCHEDULED` | Assigned vehicle M1402 is broadcasting off-schedule with no vehicle covering 2021459 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 15:30:19` | `2.69%` | `84.0%` | 334 | 189 | `+33.1s` |
| `2026-12-10 15:00:22` | `2.97%` | `85.79%` | 370 | 223 | `+58.3s` |
| `2026-12-10 14:30:18` | `4.64%` | `83.94%` | 431 | 261 | `+68.9s` |
| `2026-12-10 14:00:21` | `6.72%` | `85.38%` | 506 | 296 | `+59.3s` |
| `2026-12-10 13:30:21` | `6.34%` | `86.25%` | 568 | 311 | `+41.1s` |
| `2026-12-10 13:00:18` | `9.78%` | `87.68%` | 603 | 335 | `+40.8s` |
| `2026-12-10 12:30:18` | `9.34%` | `90.78%` | 610 | 328 | `+28.7s` |
| `2026-12-10 12:00:21` | `10.69%` | `87.64%` | 580 | 287 | `+25.2s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T15:30:19.846000+00:00`.*
