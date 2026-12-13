# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-12T06:30:17.477000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`59.63%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `109` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `109` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+38.9s` (`+0.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-2.0s` (`-0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 65 | 59.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 33 | 30.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 11 | 10.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `-54.7s` |
| **Route 11** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |
| **Route 14** | 4 | 4 | 0 | **`0.0%`** | `25.0%` | `-44.2s` |
| **Route 17** | 5 | 4 | 0 | **`0.0%`** | `80.0%` | `-22.6s` |
| **Route 18** | 5 | 5 | 0 | **`0.0%`** | `80.0%` | `+2.4 min` |
| **Route 2** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `+1.4 min` |
| **Route 22** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `-81.2s` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `40.0%` | `-73.6s` |
| **Route 323** | 3 | 2 | 0 | **`0.0%`** | `66.67%` | `+1.0 min` |
| **Route 36** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `-14.3s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 38** | `+6.9 min (+413.0s)` | `+6.9 min (+413s)` | 1 | `0.0%` |
| **Route 904** | `+5.6 min (+335.0s)` | `+5.6 min (+335s)` | 1 | `0.0%` |
| **Route 923** | `+4.2 min (+254.4s)` | `+8.8 min (+528s)` | 3 | `40.0%` |
| **Route 65** | `+4.0 min (+241.0s)` | `+4.0 min (+241s)` | 1 | `100.0%` |
| **Route 7** | `+3.5 min (+211.5s)` | `+6.9 min (+412s)` | 2 | `50.0%` |
| **Route 64** | `+2.9 min (+174.0s)` | `+9.4 min (+562s)` | 2 | `33.33%` |
| **Route 18** | `+2.4 min (+143.6s)` | `+6.0 min (+362s)` | 5 | `80.0%` |
| **Route 9** | `+2.4 min (+142.5s)` | `+3.1 min (+185s)` | 2 | `100.0%` |
| **Route 921** | `+1.9 min (+112.0s)` | `+4.0 min (+240s)` | 3 | `75.0%` |
| **Route 922** | `+1.5 min (+90.3s)` | `+6.5 min (+390s)` | 5 | `66.67%` |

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
| `2026-12-13 06:00:18` | `2.07%` | `56.83%` | 193 | 132 | `+285.4s` |
| `2026-12-13 05:30:17` | `3.28%` | `55.95%` | 244 | 157 | `+297.3s` |
| `2026-12-13 05:00:17` | `3.79%` | `55.16%` | 317 | 292 | `+369.8s` |
| `2026-12-13 04:30:18` | `4.03%` | `62.06%` | 347 | 326 | `+323.1s` |
| `2026-12-13 04:00:18` | `3.89%` | `62.03%` | 386 | 360 | `+323.5s` |
| `2026-12-13 02:30:18` | `4.1%` | `59.67%` | 463 | 419 | `+320.4s` |
| `2026-12-13 01:30:17` | `3.95%` | `60.87%` | 531 | 491 | `+275.7s` |
| `2026-12-13 01:00:17` | `4.23%` | `60.93%` | 567 | 524 | `+252.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T06:30:17.477000+00:00`.*
