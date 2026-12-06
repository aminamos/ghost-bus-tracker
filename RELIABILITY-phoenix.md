# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-06T07:00:18.586000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`67.19%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `64` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `283` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+281.2s` (`+4.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+44.5s` (`+0.7 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 43 | 67.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 9 | 14.1% |
| 🟡 **Minor Delay** | +5m to +15m late | 8 | 12.5% |
| 🔴 **Severe Delay** | Over 15m late | 4 | 6.2% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 7** | 3 | 4 | 0 | **`0.0%`** | `33.33%` | `+7.7 min` |
| **Route 70** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+18.7 min` |
| **Route 170** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-8.5s` |
| **Route 44** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.2 min` |
| **Route 29** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.8 min` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.6 min` |
| **Route 50** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `-47.7s` |
| **Route 35** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 41** | 4 | 4 | 0 | **`0.0%`** | `25.0%` | `+33.0 min` |
| **Route 19** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `+2.1 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 10** | `+45.3 min (+2716.0s)` | `+45.3 min (+2716s)` | 1 | `0.0%` |
| **Route 41** | `+33.0 min (+1981.2s)` | `+82.9 min (+4976s)` | 4 | `25.0%` |
| **Route 70** | `+18.7 min (+1121.5s)` | `+36.6 min (+2195s)` | 2 | `50.0%` |
| **Route 16** | `+7.8 min (+471.0s)` | `+10.8 min (+651s)` | 2 | `50.0%` |
| **Route 7** | `+7.7 min (+464.0s)` | `+13.8 min (+830s)` | 4 | `33.33%` |
| **Route 72** | `+5.0 min (+300.0s)` | `+5.0 min (+300s)` | 1 | `100.0%` |
| **Route 13** | `+4.2 min (+249.0s)` | `+4.2 min (+249s)` | 1 | `100.0%` |
| **Route 51** | `+4.0 min (+243.0s)` | `+4.0 min (+243s)` | 1 | `100.0%` |
| **Route 3** | `+3.9 min (+231.5s)` | `+4.6 min (+274s)` | 2 | `100.0%` |
| **Route 17** | `+3.6 min (+215.0s)` | `+4.8 min (+285s)` | 2 | `100.0%` |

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
| `2026-12-06 07:00:18` | `0.0%` | `67.19%` | 64 | 283 | `+281.2s` |
| `2026-12-06 06:30:18` | `0.0%` | `64.19%` | 152 | 314 | `+245.8s` |
| `2026-12-06 06:00:20` | `1.88%` | `70.63%` | 266 | 342 | `+296.5s` |
| `2026-12-06 05:30:18` | `3.31%` | `71.28%` | 302 | 347 | `+293.6s` |
| `2026-12-06 05:00:18` | `1.7%` | `70.25%` | 353 | 368 | `+244.8s` |
| `2026-12-06 04:30:18` | `3.37%` | `71.79%` | 386 | 371 | `+256.8s` |
| `2026-12-06 04:00:18` | `2.9%` | `67.73%` | 414 | 397 | `+240.0s` |
| `2026-12-06 03:30:19` | `2.73%` | `72.26%` | 440 | 425 | `+230.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:18.586000+00:00`.*
