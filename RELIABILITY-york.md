# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-23T07:00:47.167000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`96.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `25` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `16` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+40.7s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 24 | 96.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 4.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 107** | 6 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.7 min` |
| **Route 9899** | 5 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.9 min` |
| **Route 77** | 6 | 4 | 0 | **`0.0%`** | `83.33%` | `-3.3s` |
| **Route 20** | 7 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9899** | `+1.9 min (+111.0s)` | `+4.2 min (+252s)` | 4 | `100.0%` |
| **Route 107** | `+0.7 min (+44.0s)` | `+2.3 min (+136s)` | 2 | `100.0%` |
| **Route 1** | `+0.6 min (+33.0s)` | `+0.6 min (+33s)` | 2 | `100.0%` |
| **Route 20** | `+0.4 min (+26.4s)` | `+1.6 min (+97s)` | 4 | `100.0%` |
| **Route 77** | `-0.1 min (-3.3s)` | `+0.7 min (+44s)` | 4 | `83.33%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 107** | ~6.0m | ~6.0m | **`+0.0 min`** | `82.7 / 100` |
| **Route 9899** | ~17.5m | ~17.5m | **`+0.0 min`** | `91.0 / 100` |
| **Route 77** | ~10.0m | ~10.0m | **`+0.0 min`** | `92.5 / 100` |
| **Route 20** | ~11.0m | ~11.0m | **`+0.0 min`** | `93.7 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:47` | `0.0%` | `96.0%` | 25 | 16 | `+40.7s` |
| `2026-12-23 06:31:36` | `0.0%` | `88.24%` | 34 | 19 | `+110.7s` |
| `2026-12-23 06:00:37` | `4.44%` | `90.7%` | 45 | 27 | `+76.4s` |
| `2026-12-23 05:30:34` | `4.41%` | `89.23%` | 68 | 45 | `+67.4s` |
| `2026-12-23 05:01:21` | `4.17%` | `89.13%` | 96 | 61 | `+75.9s` |
| `2026-12-23 04:30:35` | `7.14%` | `87.18%` | 126 | 76 | `+65.0s` |
| `2026-12-23 04:01:05` | `6.45%` | `89.66%` | 155 | 86 | `+61.5s` |
| `2026-12-23 03:30:36` | `8.33%` | `91.52%` | 180 | 99 | `+79.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:47.167000+00:00`.*
