# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-11-29T07:00:18.891000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`5.41%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`61.11%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `37` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `145` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+1162.0s` (`+19.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+95.0s` (`+1.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 11 | 29.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 5.4% |
| 🔴 **Severe Delay** | Over 15m late | 5 | 13.5% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 2 | 5.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 14** | 4 | 1 | 2 | **`50.0%`** | `0.0%` | `+5.0 min` |
| **Route 19** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `-49.0s` |
| **Route 25** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 26** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+42.0 min` |
| **Route 28** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.1 min` |
| **Route 10** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.2 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 6** | 4 | 3 | 0 | **`0.0%`** | `100.0%` | `-7.5s` |
| **Route 22** | 3 | 2 | 0 | **`0.0%`** | `50.0%` | `+55.3 min` |
| **Route 1** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 45** | `+114.7 min (+6883.0s)` | `+114.7 min (+6883s)` | 1 | `0.0%` |
| **Route 22** | `+55.3 min (+3319.0s)` | `+109.7 min (+6583s)` | 2 | `50.0%` |
| **Route 26** | `+42.0 min (+2519.0s)` | `+50.2 min (+3014s)` | 2 | `0.0%` |
| **Route 51** | `+20.7 min (+1241.0s)` | `+20.7 min (+1241s)` | 1 | `0.0%` |
| **Route 48** | `+6.2 min (+373.0s)` | `+6.2 min (+373s)` | 2 | `0.0%` |
| **Route 14** | `+5.0 min (+302.0s)` | `+5.0 min (+302s)` | 1 | `0.0%` |
| **Route 10** | `+2.2 min (+131.0s)` | `+3.2 min (+192s)` | 2 | `100.0%` |
| **Route 15** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 1** | `+1.0 min (+59.0s)` | `+1.0 min (+59s)` | 1 | `100.0%` |
| **Route 41** | `+0.5 min (+28.5s)` | `+0.8 min (+48s)` | 2 | `100.0%` |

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
| `19235745` | Route 14 | `26:22:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235744` | Route 14 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:18` | `5.41%` | `61.11%` | 37 | 145 | `+1162.0s` |
| `2026-11-29 06:30:19` | `6.82%` | `78.26%` | 44 | 138 | `+548.8s` |
| `2026-11-29 06:00:17` | `8.96%` | `70.37%` | 67 | 148 | `+1771.6s` |
| `2026-11-29 05:30:17` | `6.98%` | `80.39%` | 86 | 151 | `+820.6s` |
| `2026-11-29 05:00:19` | `7.38%` | `78.18%` | 122 | 163 | `+733.7s` |
| `2026-11-29 04:30:18` | `7.64%` | `75.71%` | 144 | 172 | `+633.0s` |
| `2026-11-29 04:00:19` | `9.04%` | `66.2%` | 166 | 178 | `+635.8s` |
| `2026-11-29 03:30:17` | `9.84%` | `71.59%` | 193 | 173 | `+513.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:18.891000+00:00`.*
