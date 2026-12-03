# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-03T06:30:17.724000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`71.3%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `108` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `108` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+31.3s` (`+0.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+2.5s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 77 | 71.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 25 | 23.1% |
| 🟡 **Minor Delay** | +5m to +15m late | 6 | 5.6% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+0.9 min` |
| **Route 11** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+2.7 min` |
| **Route 14** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `-59.5s` |
| **Route 17** | 5 | 4 | 0 | **`0.0%`** | `80.0%` | `+0.5 min` |
| **Route 18** | 5 | 5 | 0 | **`0.0%`** | `80.0%` | `+1.0 min` |
| **Route 2** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route 22** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `-40.8s` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `40.0%` | `-29.4s` |
| **Route 323** | 3 | 2 | 0 | **`0.0%`** | `66.67%` | `+0.1 min` |
| **Route 36** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 38** | `+6.3 min (+376.5s)` | `+13.3 min (+796s)` | 2 | `50.0%` |
| **Route 54** | `+4.2 min (+249.0s)` | `+8.3 min (+498s)` | 2 | `50.0%` |
| **Route 923** | `+3.4 min (+206.8s)` | `+8.6 min (+513s)` | 3 | `40.0%` |
| **Route 11** | `+2.7 min (+164.3s)` | `+5.2 min (+309s)` | 3 | `66.67%` |
| **Route 925** | `+2.0 min (+117.2s)` | `+4.6 min (+276s)` | 3 | `100.0%` |
| **Route 921** | `+1.5 min (+92.0s)` | `+3.6 min (+214s)` | 3 | `100.0%` |
| **Route 65** | `+1.4 min (+86.0s)` | `+1.4 min (+86s)` | 1 | `100.0%` |
| **Route 922** | `+1.3 min (+76.8s)` | `+9.7 min (+583s)` | 5 | `50.0%` |
| **Route 924** | `+1.2 min (+69.2s)` | `+3.4 min (+202s)` | 6 | `100.0%` |
| **Route 9** | `+1.1 min (+66.0s)` | `+1.9 min (+112s)` | 2 | `100.0%` |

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
| `2026-12-03 06:30:17` | `0.0%` | `71.3%` | 108 | 108 | `+31.3s` |
| `2026-12-03 06:00:17` | `1.7%` | `56.98%` | 176 | 172 | `+23.7s` |
| `2026-12-03 04:00:17` | `5.56%` | `59.67%` | 396 | 362 | `+11.9s` |
| `2026-12-03 03:30:18` | `6.44%` | `60.8%` | 450 | 398 | `+21.0s` |
| `2026-12-03 02:30:17` | `7.32%` | `62.8%` | 533 | 465 | `+24.2s` |
| `2026-12-03 02:00:17` | `7.47%` | `59.92%` | 576 | 511 | `+32.2s` |
| `2026-12-03 01:30:18` | `7.29%` | `58.55%` | 631 | 554 | `+25.0s` |
| `2026-12-03 01:00:18` | `7.24%` | `56.82%` | 718 | 616 | `+21.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T06:30:17.724000+00:00`.*
