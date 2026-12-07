# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-07T07:00:17.703000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`66.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `51` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `51` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+42.1s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+48.0s` (`+0.8 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 34 | 66.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 12 | 23.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 5 | 9.8% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.1 min` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-18.0s` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `-153.3s` |
| **Route 18** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+2.3 min` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-86.5s` |
| **Route 3** | 4 | 3 | 0 | **`0.0%`** | `75.0%` | `+4.4 min` |
| **Route 4** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `-399.0s` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-161.0s` |
| **Route 62** | 2 | 1 | 0 | **`0.0%`** | `50.0%` | `+5.0 min` |
| **Route 63** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-32.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 68** | `+7.3 min (+440.0s)` | `+7.3 min (+440s)` | 1 | `0.0%` |
| **Route 74** | `+5.3 min (+316.0s)` | `+5.3 min (+316s)` | 1 | `0.0%` |
| **Route 62** | `+5.0 min (+298.0s)` | `+6.9 min (+414s)` | 1 | `50.0%` |
| **Route 3** | `+4.4 min (+264.2s)` | `+9.9 min (+595s)` | 3 | `75.0%` |
| **Route 921** | `+4.2 min (+253.0s)` | `+6.2 min (+369s)` | 2 | `50.0%` |
| **Route 925** | `+2.5 min (+150.5s)` | `+3.7 min (+222s)` | 2 | `100.0%` |
| **Route 922** | `+2.4 min (+146.0s)` | `+3.6 min (+216s)` | 2 | `100.0%` |
| **Route 18** | `+2.3 min (+139.0s)` | `+3.9 min (+233s)` | 3 | `100.0%` |
| **Route 64** | `+1.9 min (+116.5s)` | `+3.1 min (+185s)` | 1 | `100.0%` |
| **Route 924** | `+1.3 min (+77.7s)` | `+4.9 min (+295s)` | 3 | `66.67%` |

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
| `2026-12-07 07:00:17` | `0.0%` | `66.67%` | 51 | 51 | `+42.1s` |
| `2026-12-07 05:30:17` | `2.06%` | `73.68%` | 194 | 197 | `+125.2s` |
| `2026-12-07 04:00:17` | `3.19%` | `76.24%` | 313 | 316 | `+139.0s` |
| `2026-12-07 03:30:17` | `4.39%` | `74.62%` | 342 | 338 | `+126.9s` |
| `2026-12-07 03:00:17` | `5.12%` | `75.57%` | 371 | 366 | `+142.8s` |
| `2026-12-07 02:00:17` | `4.45%` | `71.18%` | 427 | 412 | `+196.9s` |
| `2026-12-07 01:30:17` | `4.2%` | `65.28%` | 452 | 440 | `+242.8s` |
| `2026-12-07 01:00:17` | `4.25%` | `66.24%` | 494 | 483 | `+196.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-07T07:00:17.703000+00:00`.*
