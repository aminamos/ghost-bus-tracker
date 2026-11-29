# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-11-29T07:00:19.841000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`68.33%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `60` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `304` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+227.3s` (`+3.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+75.0s` (`+1.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 41 | 68.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 8 | 13.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 9 | 15.0% |
| 🔴 **Severe Delay** | Over 15m late | 2 | 3.3% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 35** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `+2.4 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-91.0s` |
| **Route 50** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+1.9 min` |
| **Route 7** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+4.3 min` |
| **Route 170** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.6 min` |
| **Route 19** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+1.1 min` |
| **Route 44** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+4.1 min` |
| **Route 3** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.7 min` |
| **Route 51** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+20.6 min` |
| **Route 27** | 5 | 5 | 0 | **`0.0%`** | `60.0%` | `+20.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 51** | `+20.6 min (+1235.0s)` | `+54.6 min (+3279s)` | 3 | `0.0%` |
| **Route 27** | `+20.4 min (+1223.0s)` | `+92.3 min (+5539s)` | 5 | `60.0%` |
| **Route 138** | `+5.4 min (+322.0s)` | `+5.4 min (+322s)` | 1 | `0.0%` |
| **Route 77** | `+5.3 min (+321.0s)` | `+5.3 min (+321s)` | 1 | `0.0%` |
| **Route 72** | `+5.0 min (+299.0s)` | `+5.0 min (+299s)` | 1 | `100.0%` |
| **Route 7** | `+4.3 min (+257.7s)` | `+6.2 min (+369s)` | 3 | `33.33%` |
| **Route 44** | `+4.1 min (+244.5s)` | `+4.1 min (+247s)` | 2 | `100.0%` |
| **Route 17** | `+3.7 min (+220.0s)` | `+5.0 min (+300s)` | 2 | `100.0%` |
| **Route 35** | `+2.4 min (+143.0s)` | `+5.8 min (+351s)` | 4 | `75.0%` |
| **Route 29** | `+2.0 min (+117.5s)` | `+3.9 min (+232s)` | 2 | `100.0%` |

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
| `2026-11-29 07:00:19` | `0.0%` | `68.33%` | 60 | 304 | `+227.3s` |
| `2026-11-29 06:30:20` | `0.0%` | `72.48%` | 149 | 330 | `+171.0s` |
| `2026-11-29 06:00:18` | `2.42%` | `78.01%` | 248 | 351 | `+167.5s` |
| `2026-11-29 05:30:18` | `4.04%` | `74.3%` | 297 | 348 | `+219.4s` |
| `2026-11-29 05:00:20` | `3.02%` | `74.06%` | 331 | 378 | `+228.7s` |
| `2026-11-29 04:30:19` | `2.41%` | `69.97%` | 374 | 378 | `+226.7s` |
| `2026-11-29 04:00:20` | `2.77%` | `71.09%` | 397 | 399 | `+223.3s` |
| `2026-11-29 03:30:19` | `3.11%` | `72.89%` | 418 | 413 | `+225.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:19.841000+00:00`.*
