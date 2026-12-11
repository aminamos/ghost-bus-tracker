# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-11T07:00:17.393000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`64.06%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `64` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `65` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+28.5s` (`+0.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-2.5s` (`-0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 41 | 64.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 19 | 29.7% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 6.2% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-59.0s` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-39.5s` |
| **Route 14** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-201.5s` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+0.8 min` |
| **Route 18** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.2 min` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-59.0s` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `40.0%` | `-83.2s` |
| **Route 36** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.6 min` |
| **Route 4** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `-46.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 901** | `+12.0 min (+719.0s)` | `+12.0 min (+719s)` | 1 | `0.0%` |
| **Route 54** | `+7.2 min (+431.0s)` | `+7.2 min (+431s)` | 1 | `0.0%` |
| **Route 923** | `+5.0 min (+303.0s)` | `+10.2 min (+612s)` | 2 | `66.67%` |
| **Route 921** | `+4.1 min (+248.0s)` | `+4.9 min (+294s)` | 2 | `100.0%` |
| **Route 18** | `+3.2 min (+190.0s)` | `+4.1 min (+248s)` | 2 | `100.0%` |
| **Route 63** | `+2.6 min (+155.0s)` | `+4.7 min (+284s)` | 2 | `100.0%` |
| **Route 922** | `+2.5 min (+152.0s)` | `+5.5 min (+330s)` | 4 | `75.0%` |
| **Route 36** | `+1.6 min (+97.5s)` | `+3.3 min (+198s)` | 2 | `100.0%` |
| **Route 2** | `+1.3 min (+77.0s)` | `+2.7 min (+160s)` | 2 | `100.0%` |
| **Route 17** | `+0.8 min (+45.0s)` | `+2.7 min (+161s)` | 3 | `66.67%` |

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
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-11 07:00:17` | `0.0%` | `64.06%` | 64 | 65 | `+28.5s` |
| `2026-12-11 06:30:17` | `0.0%` | `64.1%` | 117 | 119 | `+26.3s` |
| `2026-12-11 06:00:17` | `1.16%` | `63.74%` | 173 | 177 | `+32.4s` |
| `2026-12-11 05:00:17` | `2.41%` | `65.93%` | 290 | 282 | `+70.3s` |
| `2026-12-11 04:00:17` | `3.88%` | `69.25%` | 387 | 374 | `+69.8s` |
| `2026-12-11 03:30:17` | `4.85%` | `67.0%` | 433 | 412 | `+67.7s` |
| `2026-12-11 02:00:17` | `5.15%` | `65.27%` | 544 | 520 | `+68.4s` |
| `2026-12-11 01:00:19` | `4.6%` | `61.48%` | 695 | 636 | `+88.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-11T07:00:17.393000+00:00`.*
