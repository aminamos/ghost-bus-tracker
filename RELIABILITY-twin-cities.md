# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-06T07:00:17.437000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`64.41%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `61` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `59` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+25.4s` (`+0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+2.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 38 | 62.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 15 | 24.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 6 | 9.8% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 2 | 3.3% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-84.5s` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `-138.0s` |
| **Route 18** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+0.6 min` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+4.4 min` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-423.5s` |
| **Route 3** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `+4.4 min` |
| **Route 4** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-68.5s` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-99.0s` |
| **Route 62** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.1 min` |
| **Route 63** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-54.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 3** | `+4.4 min (+266.8s)` | `+7.3 min (+439s)` | 4 | `50.0%` |
| **Route 925** | `+4.4 min (+265.5s)` | `+7.1 min (+424s)` | 2 | `50.0%` |
| **Route 2** | `+4.4 min (+263.0s)` | `+6.9 min (+412s)` | 2 | `50.0%` |
| **Route 922** | `+3.8 min (+227.2s)` | `+6.9 min (+413s)` | 4 | `75.0%` |
| **Route 921** | `+2.8 min (+168.5s)` | `+5.8 min (+347s)` | 2 | `50.0%` |
| **Route 61** | `+2.4 min (+146.0s)` | `+2.4 min (+146s)` | 1 | `100.0%` |
| **Route 64** | `+1.4 min (+85.0s)` | `+1.9 min (+114s)` | 1 | `100.0%` |
| **Route 923** | `+1.2 min (+74.7s)` | `+3.1 min (+188s)` | 3 | `100.0%` |
| **Route 18** | `+0.6 min (+36.3s)` | `+2.0 min (+118s)` | 3 | `66.67%` |
| **Route 68** | `+0.4 min (+22.0s)` | `+1.9 min (+113s)` | 2 | `50.0%` |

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
| `2026-12-06 07:00:17` | `0.0%` | `64.41%` | 61 | 59 | `+25.4s` |
| `2026-12-06 06:30:17` | `0.0%` | `79.13%` | 117 | 116 | `+94.8s` |
| `2026-12-06 06:00:17` | `1.11%` | `65.91%` | 180 | 183 | `+112.7s` |
| `2026-12-06 05:30:17` | `2.63%` | `69.55%` | 228 | 228 | `+140.2s` |
| `2026-12-06 05:00:17` | `2.17%` | `73.23%` | 277 | 277 | `+174.7s` |
| `2026-12-06 04:30:17` | `1.88%` | `71.61%` | 319 | 315 | `+190.8s` |
| `2026-12-06 04:00:17` | `2.75%` | `69.97%` | 364 | 363 | `+182.0s` |
| `2026-12-06 03:30:17` | `3.81%` | `75.13%` | 394 | 390 | `+143.2s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.437000+00:00`.*
