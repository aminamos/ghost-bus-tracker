# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-11T07:00:18.504000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`66.1%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `59` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `347` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+145.1s` (`+2.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+35.0s` (`+0.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 39 | 66.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 11 | 18.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 7 | 11.9% |
| 🔴 **Severe Delay** | Over 15m late | 2 | 3.4% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |
| **Route 0** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-69.0s` |
| **Route 50** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.5 min` |
| **Route 35** | 5 | 6 | 0 | **`0.0%`** | `40.0%` | `+3.1 min` |
| **Route 7** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+0.4 min` |
| **Route 16** | 2 | 3 | 0 | **`0.0%`** | `100.0%` | `+1.4 min` |
| **Route 70** | 2 | 3 | 0 | **`0.0%`** | `50.0%` | `-14.0s` |
| **Route 27** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+0.7 min` |
| **Route 77** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+9.2 min` |
| **Route 43** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-13.5s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 8** | `+16.0 min (+959.5s)` | `+30.9 min (+1851s)` | 2 | `50.0%` |
| **Route 3** | `+13.3 min (+800.0s)` | `+33.8 min (+2030s)` | 3 | `66.67%` |
| **Route 77** | `+9.2 min (+553.5s)` | `+15.0 min (+898s)` | 2 | `50.0%` |
| **Route 51** | `+3.9 min (+231.0s)` | `+3.9 min (+231s)` | 1 | `100.0%` |
| **Route 17** | `+3.3 min (+198.0s)` | `+6.3 min (+378s)` | 2 | `50.0%` |
| **Route 35** | `+3.1 min (+186.2s)` | `+10.1 min (+606s)` | 6 | `40.0%` |
| **Route B** | `+2.7 min (+160.0s)` | `+12.0 min (+720s)` | 6 | `66.67%` |
| **Route 50** | `+2.5 min (+150.0s)` | `+4.9 min (+294s)` | 2 | `100.0%` |
| **Route 44** | `+2.5 min (+147.0s)` | `+5.6 min (+338s)` | 2 | `50.0%` |
| **Route 138** | `+2.0 min (+123.0s)` | `+2.0 min (+123s)` | 1 | `100.0%` |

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
| `2026-12-11 07:00:18` | `0.0%` | `66.1%` | 59 | 347 | `+145.1s` |
| `2026-12-11 06:30:19` | `0.0%` | `73.83%` | 149 | 389 | `+132.0s` |
| `2026-12-11 06:00:18` | `3.83%` | `74.9%` | 261 | 414 | `+139.4s` |
| `2026-12-11 05:30:24` | `3.79%` | `76.72%` | 317 | 459 | `+217.6s` |
| `2026-12-11 05:00:18` | `3.31%` | `71.51%` | 363 | 515 | `+234.9s` |
| `2026-12-11 04:30:22` | `4.53%` | `76.25%` | 397 | 544 | `+242.8s` |
| `2026-12-11 04:00:19` | `2.36%` | `76.03%` | 424 | 588 | `+235.2s` |
| `2026-12-11 03:30:19` | `2.7%` | `76.39%` | 445 | 612 | `+253.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-11T07:00:18.504000+00:00`.*
