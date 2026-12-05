# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-05T07:00:19.698000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`74.58%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `59` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `342` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+152.4s` (`+2.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+77.0s` (`+1.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 44 | 74.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 10 | 16.9% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 6.8% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 1.7% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `-1.0s` |
| **Route 35** | 5 | 5 | 0 | **`0.0%`** | `80.0%` | `+1.9 min` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+6.9 min` |
| **Route 27** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+2.3 min` |
| **Route 3** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-113.0s` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.1 min` |
| **Route 70** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+33.3 min` |
| **Route 44** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+2.7 min` |
| **Route 50** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-39.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 70** | `+33.3 min (+1996.0s)` | `+69.1 min (+4147s)` | 2 | `0.0%` |
| **Route 72** | `+12.5 min (+749.0s)` | `+12.5 min (+749s)` | 1 | `0.0%` |
| **Route 51** | `+7.1 min (+426.0s)` | `+7.1 min (+426s)` | 1 | `0.0%` |
| **Route 16** | `+6.9 min (+416.0s)` | `+9.2 min (+552s)` | 2 | `50.0%` |
| **Route 77** | `+4.7 min (+280.0s)` | `+4.7 min (+280s)` | 1 | `100.0%` |
| **Route 138** | `+3.2 min (+194.0s)` | `+3.2 min (+194s)` | 1 | `100.0%` |
| **Route 17** | `+3.1 min (+189.0s)` | `+3.8 min (+230s)` | 2 | `100.0%` |
| **Route 13** | `+2.9 min (+174.0s)` | `+2.9 min (+174s)` | 1 | `100.0%` |
| **Route 44** | `+2.7 min (+163.5s)` | `+6.1 min (+368s)` | 2 | `50.0%` |
| **Route 27** | `+2.3 min (+138.0s)` | `+3.5 min (+212s)` | 3 | `100.0%` |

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
| `2026-12-05 07:00:19` | `0.0%` | `74.58%` | 59 | 342 | `+152.4s` |
| `2026-12-05 06:30:20` | `0.68%` | `71.92%` | 147 | 366 | `+174.6s` |
| `2026-12-05 06:00:19` | `2.22%` | `71.21%` | 270 | 401 | `+168.9s` |
| `2026-12-05 05:30:18` | `3.49%` | `76.64%` | 315 | 434 | `+195.9s` |
| `2026-12-05 05:00:28` | `4.35%` | `68.75%` | 368 | 485 | `+228.0s` |
| `2026-12-05 04:30:18` | `4.01%` | `68.41%` | 399 | 492 | `+242.7s` |
| `2026-12-05 04:00:20` | `2.78%` | `72.32%` | 431 | 547 | `+242.5s` |
| `2026-12-05 03:30:19` | `3.17%` | `71.43%` | 441 | 588 | `+226.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:19.698000+00:00`.*
