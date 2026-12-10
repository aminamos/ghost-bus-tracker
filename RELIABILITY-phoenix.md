# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-10T07:00:20.676000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`1.67%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`67.8%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `60` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `360` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+120.9s` (`+2.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+22.0s` (`+0.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 40 | 66.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 11 | 18.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 6 | 10.0% |
| 🔴 **Severe Delay** | Over 15m late | 2 | 3.3% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1 | 1.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 41** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `-16.0s` |
| **Route 19** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |
| **Route 35** | 5 | 5 | 0 | **`0.0%`** | `60.0%` | `+0.7 min` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+29.1 min` |
| **Route 27** | 3 | 4 | 0 | **`0.0%`** | `66.67%` | `+2.5 min` |
| **Route 3** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.5 min` |
| **Route 51** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+7.5 min` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+3.8 min` |
| **Route 70** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+9.9 min` |
| **Route 50** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.6 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 16** | `+29.1 min (+1746.0s)` | `+57.3 min (+3438s)` | 2 | `50.0%` |
| **Route 70** | `+9.9 min (+593.0s)` | `+20.4 min (+1225s)` | 2 | `50.0%` |
| **Route FBUZ** | `+8.0 min (+479.0s)` | `+8.0 min (+479s)` | 1 | `0.0%` |
| **Route 51** | `+7.5 min (+451.5s)` | `+7.7 min (+460s)` | 2 | `0.0%` |
| **Route 17** | `+3.8 min (+228.5s)` | `+5.5 min (+329s)` | 2 | `50.0%` |
| **Route 27** | `+2.5 min (+153.0s)` | `+5.8 min (+345s)` | 4 | `66.67%` |
| **Route 0** | `+2.3 min (+135.5s)` | `+3.3 min (+200s)` | 3 | `100.0%` |
| **Route 138** | `+2.0 min (+122.0s)` | `+2.0 min (+122s)` | 1 | `100.0%` |
| **Route 50** | `+1.6 min (+96.0s)` | `+2.2 min (+134s)` | 2 | `100.0%` |
| **Route 44** | `+1.5 min (+92.0s)` | `+1.5 min (+92s)` | 1 | `100.0%` |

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
| `24732440` | Route 41 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:20` | `1.67%` | `67.8%` | 60 | 360 | `+120.9s` |
| `2026-12-10 06:30:19` | `0.0%` | `73.65%` | 148 | 392 | `+133.2s` |
| `2026-12-10 06:00:19` | `3.31%` | `77.19%` | 272 | 421 | `+191.8s` |
| `2026-12-10 05:30:19` | `3.56%` | `79.87%` | 309 | 462 | `+161.9s` |
| `2026-12-10 05:00:20` | `5.1%` | `75.52%` | 353 | 495 | `+155.6s` |
| `2026-12-10 04:30:20` | `4.59%` | `76.74%` | 392 | 509 | `+190.6s` |
| `2026-12-10 04:00:21` | `4.13%` | `73.42%` | 412 | 582 | `+193.7s` |
| `2026-12-10 03:30:18` | `3.63%` | `81.13%` | 441 | 598 | `+194.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:20.676000+00:00`.*
