# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-14T07:00:19.528000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`62.96%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `54` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `277` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+172.8s` (`+2.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+126.0s` (`+2.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 34 | 63.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 7 | 13.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 12 | 22.2% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 1.9% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+3.5 min` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.7 min` |
| **Route 29** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `-3.3s` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.3 min` |
| **Route 90** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.3 min` |
| **Route 0** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+3.5 min` |
| **Route 27** | 4 | 4 | 0 | **`0.0%`** | `25.0%` | `+5.0 min` |
| **Route 7** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+4.9 min` |
| **Route 35** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `+7.2 min` |
| **Route 32** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-31.5s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 43** | `+7.9 min (+474.0s)` | `+7.9 min (+474s)` | 1 | `0.0%` |
| **Route 35** | `+7.2 min (+431.2s)` | `+20.4 min (+1227s)` | 4 | `75.0%` |
| **Route 50** | `+5.5 min (+331.0s)` | `+9.5 min (+572s)` | 3 | `33.33%` |
| **Route 27** | `+5.0 min (+303.0s)` | `+12.3 min (+737s)` | 4 | `25.0%` |
| **Route 7** | `+4.9 min (+294.7s)` | `+8.3 min (+499s)` | 3 | `33.33%` |
| **Route 51** | `+4.7 min (+283.0s)` | `+6.9 min (+416s)` | 2 | `50.0%` |
| **Route 70** | `+4.6 min (+276.0s)` | `+4.6 min (+276s)` | 2 | `100.0%` |
| **Route 17** | `+3.7 min (+221.5s)` | `+4.8 min (+288s)` | 2 | `100.0%` |
| **Route 19** | `+3.5 min (+211.7s)` | `+8.6 min (+514s)` | 3 | `0.0%` |
| **Route 0** | `+3.5 min (+209.5s)` | `+8.6 min (+514s)` | 2 | `0.0%` |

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
| `2026-12-14 07:00:19` | `0.0%` | `62.96%` | 54 | 277 | `+172.8s` |
| `2026-12-14 06:30:36` | `0.76%` | `69.23%` | 131 | 296 | `+200.9s` |
| `2026-12-14 06:00:20` | `3.65%` | `79.62%` | 219 | 313 | `+183.9s` |
| `2026-12-14 05:30:20` | `3.88%` | `75.0%` | 259 | 312 | `+202.7s` |
| `2026-12-14 05:00:33` | `3.64%` | `73.21%` | 276 | 328 | `+212.8s` |
| `2026-12-14 04:30:34` | `4.25%` | `75.34%` | 307 | 343 | `+199.9s` |
| `2026-12-14 04:00:19` | `2.84%` | `75.0%` | 319 | 363 | `+220.4s` |
| `2026-12-14 03:30:20` | `4.23%` | `73.82%` | 332 | 396 | `+212.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:00:19.528000+00:00`.*
