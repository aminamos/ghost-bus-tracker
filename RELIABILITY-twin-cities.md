# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-14T07:00:18.096000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`75.47%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `53` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `41` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+127.4s` (`+2.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+108.0s` (`+1.8 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 40 | 75.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 4 | 7.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 9 | 17.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+3.9 min` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.6 min` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `-9.7s` |
| **Route 18** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+2.4 min` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-284.5s` |
| **Route 3** | 4 | 3 | 0 | **`0.0%`** | `25.0%` | `+4.2 min` |
| **Route 4** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.8 min` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.7 min` |
| **Route 62** | 2 | 1 | 0 | **`0.0%`** | `50.0%` | `+4.7 min` |
| **Route 63** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 901** | `+8.6 min (+516.0s)` | `+8.6 min (+516s)` | 1 | `0.0%` |
| **Route 36** | `+4.9 min (+296.0s)` | `+4.9 min (+296s)` | 1 | `100.0%` |
| **Route 924** | `+4.8 min (+288.0s)` | `+6.8 min (+411s)` | 3 | `66.67%` |
| **Route 62** | `+4.7 min (+282.0s)` | `+6.2 min (+373s)` | 1 | `50.0%` |
| **Route 923** | `+4.5 min (+271.0s)` | `+7.7 min (+460s)` | 3 | `66.67%` |
| **Route 3** | `+4.2 min (+252.5s)` | `+9.2 min (+555s)` | 3 | `25.0%` |
| **Route 10** | `+3.9 min (+233.5s)` | `+5.5 min (+327s)` | 2 | `50.0%` |
| **Route 11** | `+3.6 min (+218.5s)` | `+4.6 min (+277s)` | 2 | `100.0%` |
| **Route 921** | `+3.0 min (+182.0s)` | `+5.0 min (+302s)` | 2 | `50.0%` |
| **Route 925** | `+3.0 min (+179.0s)` | `+3.9 min (+233s)` | 2 | `100.0%` |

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
| `2026-12-14 07:00:18` | `0.0%` | `75.47%` | 53 | 41 | `+127.4s` |
| `2026-12-14 06:00:18` | `0.68%` | `77.24%` | 146 | 103 | `+151.2s` |
| `2026-12-14 05:30:17` | `2.65%` | `80.43%` | 189 | 130 | `+136.2s` |
| `2026-12-14 04:00:17` | `2.57%` | `76.24%` | 311 | 191 | `+156.6s` |
| `2026-12-14 03:30:18` | `3.25%` | `77.06%` | 339 | 203 | `+157.8s` |
| `2026-12-14 03:00:17` | `3.89%` | `75.72%` | 361 | 212 | `+143.0s` |
| `2026-12-14 02:30:17` | `3.92%` | `75.0%` | 384 | 224 | `+160.7s` |
| `2026-12-14 02:00:18` | `3.39%` | `70.43%` | 414 | 238 | `+171.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:00:18.096000+00:00`.*
