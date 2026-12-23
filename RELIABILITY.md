# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-23T07:00:17.963000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`66.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `65` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `50` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+44.8s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-3.0s` (`-0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 42 | 64.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 17 | 26.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 4.6% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 1.5% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 2 | 3.1% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.1 min` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.3 min` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+1.6 min` |
| **Route 18** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+10.8 min` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-42.5s` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-116.0s` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `60.0%` | `-66.2s` |
| **Route 36** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.7 min` |
| **Route 4** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+1.2 min` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-130.5s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 18** | `+10.8 min (+648.3s)` | `+33.4 min (+2001s)` | 3 | `33.33%` |
| **Route 63** | `+4.7 min (+280.5s)` | `+5.4 min (+323s)` | 2 | `50.0%` |
| **Route 921** | `+3.7 min (+224.0s)` | `+3.9 min (+235s)` | 2 | `100.0%` |
| **Route 923** | `+3.5 min (+211.3s)` | `+4.3 min (+260s)` | 2 | `100.0%` |
| **Route 11** | `+2.3 min (+137.0s)` | `+2.3 min (+140s)` | 2 | `100.0%` |
| **Route 922** | `+1.7 min (+101.0s)` | `+3.6 min (+215s)` | 3 | `100.0%` |
| **Route 17** | `+1.6 min (+94.0s)` | `+2.6 min (+158s)` | 3 | `100.0%` |
| **Route 64** | `+1.3 min (+80.5s)` | `+1.5 min (+89s)` | 1 | `100.0%` |
| **Route 4** | `+1.2 min (+70.7s)` | `+5.6 min (+337s)` | 3 | `33.33%` |
| **Route 36** | `+0.7 min (+42.5s)` | `+1.5 min (+88s)` | 2 | `100.0%` |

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
| `2026-12-23 07:00:17` | `0.0%` | `66.67%` | 65 | 50 | `+44.8s` |
| `2026-12-23 06:00:17` | `1.74%` | `65.09%` | 174 | 119 | `+29.2s` |
| `2026-12-23 05:30:17` | `2.68%` | `68.81%` | 232 | 153 | `+38.6s` |
| `2026-12-23 04:30:17` | `3.33%` | `66.14%` | 350 | 202 | `+110.7s` |
| `2026-12-23 04:00:18` | `4.0%` | `65.0%` | 396 | 224 | `+116.3s` |
| `2026-12-23 03:30:17` | `4.89%` | `69.15%` | 432 | 243 | `+89.5s` |
| `2026-12-23 03:00:18` | `5.17%` | `70.62%` | 466 | 256 | `+89.6s` |
| `2026-12-23 02:30:18` | `5.3%` | `66.43%` | 474 | 259 | `+68.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:17.963000+00:00`.*
