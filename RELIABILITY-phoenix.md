# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-03T07:00:25.261000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`68.89%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `46` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `368` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+162.7s` (`+2.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+16.0s` (`+0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 31 | 67.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 9 | 19.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 6.5% |
| 🔴 **Severe Delay** | Over 15m late | 2 | 4.3% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.8 min` |
| **Route 35** | 5 | 5 | 0 | **`0.0%`** | `40.0%` | `+1.7 min` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-22.5s` |
| **Route 27** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+0.6 min` |
| **Route 3** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+6.1 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-36.5s` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-14.0s` |
| **Route 70** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+6.7 min` |
| **Route 50** | 2 | 3 | 0 | **`0.0%`** | `100.0%` | `-24.0s` |
| **Route 0** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+1.1 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 138** | `+33.5 min (+2007.5s)` | `+65.0 min (+3902s)` | 2 | `50.0%` |
| **Route 70** | `+6.7 min (+403.0s)` | `+10.6 min (+638s)` | 2 | `50.0%` |
| **Route 3** | `+6.1 min (+363.3s)` | `+18.5 min (+1110s)` | 3 | `66.67%` |
| **Route 29** | `+4.7 min (+282.0s)` | `+5.0 min (+298s)` | 2 | `100.0%` |
| **Route 51** | `+3.0 min (+183.0s)` | `+3.0 min (+183s)` | 2 | `100.0%` |
| **Route 35** | `+1.7 min (+103.0s)` | `+11.7 min (+702s)` | 5 | `40.0%` |
| **Route 7** | `+1.5 min (+90.2s)` | `+5.9 min (+352s)` | 4 | `50.0%` |
| **Route 44** | `+1.3 min (+76.0s)` | `+1.3 min (+76s)` | 1 | `100.0%` |
| **Route 0** | `+1.1 min (+69.0s)` | `+3.5 min (+212s)` | 2 | `50.0%` |
| **Route 45** | `+1.1 min (+65.0s)` | `+1.1 min (+65s)` | 1 | `100.0%` |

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
| `2026-12-03 07:00:25` | `0.0%` | `68.89%` | 46 | 368 | `+162.7s` |
| `2026-12-03 06:30:19` | `0.0%` | `75.76%` | 132 | 400 | `+182.8s` |
| `2026-12-03 06:00:18` | `4.0%` | `78.75%` | 250 | 434 | `+197.6s` |
| `2026-12-03 05:30:20` | `3.78%` | `78.14%` | 291 | 479 | `+171.0s` |
| `2026-12-03 05:00:19` | `3.43%` | `73.0%` | 350 | 498 | `+178.3s` |
| `2026-12-03 04:30:20` | `4.5%` | `74.24%` | 378 | 499 | `+203.5s` |
| `2026-12-03 04:00:19` | `4.49%` | `75.13%` | 401 | 563 | `+198.5s` |
| `2026-12-03 03:30:20` | `3.85%` | `81.66%` | 416 | 594 | `+174.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T07:00:25.261000+00:00`.*
