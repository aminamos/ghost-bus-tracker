# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-07T07:00:19.115000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`66.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `63` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `271` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+294.2s` (`+4.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+63.0s` (`+1.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 42 | 66.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 10 | 15.9% |
| 🟡 **Minor Delay** | +5m to +15m late | 6 | 9.5% |
| 🔴 **Severe Delay** | Over 15m late | 5 | 7.9% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 4 | 4 | 0 | **`0.0%`** | `25.0%` | `+4.9 min` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+7.2 min` |
| **Route 29** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route 90** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.2 min` |
| **Route 44** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-21.0s` |
| **Route 27** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `+4.7 min` |
| **Route 7** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+2.9 min` |
| **Route 35** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+2.0 min` |
| **Route 41** | 3 | 4 | 0 | **`0.0%`** | `66.67%` | `+7.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 60** | `+85.5 min (+5133.0s)` | `+85.5 min (+5133s)` | 1 | `0.0%` |
| **Route 106** | `+48.5 min (+2909.0s)` | `+53.5 min (+3209s)` | 1 | `0.0%` |
| **Route 12** | `+8.7 min (+522.0s)` | `+8.7 min (+522s)` | 1 | `0.0%` |
| **Route 17** | `+7.2 min (+435.0s)` | `+18.1 min (+1088s)` | 3 | `66.67%` |
| **Route 41** | `+7.2 min (+430.3s)` | `+16.9 min (+1011s)` | 4 | `66.67%` |
| **Route 13** | `+4.9 min (+293.0s)` | `+4.9 min (+293s)` | 1 | `100.0%` |
| **Route 19** | `+4.9 min (+291.5s)` | `+13.3 min (+800s)` | 4 | `25.0%` |
| **Route 27** | `+4.7 min (+284.8s)` | `+14.8 min (+888s)` | 4 | `50.0%` |
| **Route 50** | `+4.7 min (+279.0s)` | `+14.8 min (+890s)` | 3 | `66.67%` |
| **Route 70** | `+3.6 min (+218.0s)` | `+3.6 min (+218s)` | 3 | `100.0%` |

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
| `2026-12-07 07:00:19` | `0.0%` | `66.67%` | 63 | 271 | `+294.2s` |
| `2026-12-07 06:30:24` | `0.0%` | `68.5%` | 127 | 291 | `+172.1s` |
| `2026-12-07 06:00:20` | `2.79%` | `81.82%` | 215 | 310 | `+153.7s` |
| `2026-12-07 05:30:18` | `3.23%` | `77.08%` | 248 | 318 | `+193.2s` |
| `2026-12-07 05:00:25` | `3.64%` | `73.38%` | 275 | 322 | `+202.5s` |
| `2026-12-07 04:30:20` | `3.92%` | `74.57%` | 306 | 321 | `+213.9s` |
| `2026-12-07 04:00:18` | `1.91%` | `75.82%` | 314 | 343 | `+225.5s` |
| `2026-12-07 03:30:18` | `5.49%` | `75.24%` | 328 | 369 | `+238.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-07T07:00:19.115000+00:00`.*
