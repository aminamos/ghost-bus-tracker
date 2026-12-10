# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-10T06:30:17.767000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`62.39%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `117` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `118` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+12.8s` (`+0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-6.0s` (`-0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 73 | 62.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 36 | 30.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 8 | 6.8% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `-4.7s` |
| **Route 11** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `+0.8 min` |
| **Route 14** | 4 | 4 | 0 | **`0.0%`** | `25.0%` | `-128.2s` |
| **Route 17** | 5 | 4 | 0 | **`0.0%`** | `20.0%` | `-43.0s` |
| **Route 18** | 5 | 5 | 0 | **`0.0%`** | `80.0%` | `+1.1 min` |
| **Route 2** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `+1.1 min` |
| **Route 22** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `-72.8s` |
| **Route 3** | 6 | 6 | 0 | **`0.0%`** | `33.33%` | `+1.6 min` |
| **Route 323** | 3 | 2 | 0 | **`0.0%`** | `66.67%` | `-62.3s` |
| **Route 36** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.1 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 38** | `+6.9 min (+412.0s)` | `+6.9 min (+412s)` | 1 | `0.0%` |
| **Route 923** | `+3.9 min (+231.2s)` | `+7.6 min (+458s)` | 3 | `75.0%` |
| **Route 64** | `+2.8 min (+169.3s)` | `+7.2 min (+432s)` | 2 | `66.67%` |
| **Route 921** | `+2.6 min (+157.5s)` | `+5.6 min (+335s)` | 3 | `75.0%` |
| **Route 7** | `+2.4 min (+142.0s)` | `+2.4 min (+142s)` | 1 | `100.0%` |
| **Route 3** | `+1.6 min (+95.2s)` | `+14.6 min (+873s)` | 6 | `33.33%` |
| **Route 922** | `+1.3 min (+77.5s)` | `+10.3 min (+616s)` | 5 | `66.67%` |
| **Route 65** | `+1.2 min (+70.0s)` | `+1.2 min (+70s)` | 1 | `100.0%` |
| **Route 2** | `+1.1 min (+67.8s)` | `+6.5 min (+387s)` | 4 | `50.0%` |
| **Route 18** | `+1.1 min (+63.2s)` | `+2.4 min (+141s)` | 5 | `80.0%` |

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
| `2026-12-10 06:30:17` | `0.0%` | `62.39%` | 117 | 118 | `+12.8s` |
| `2026-12-10 06:00:17` | `1.14%` | `59.2%` | 176 | 180 | `+10.2s` |
| `2026-12-10 05:30:17` | `2.61%` | `68.78%` | 230 | 229 | `+40.1s` |
| `2026-12-10 05:00:18` | `2.13%` | `67.04%` | 282 | 279 | `+49.5s` |
| `2026-12-10 04:30:18` | `2.5%` | `69.07%` | 360 | 345 | `+52.4s` |
| `2026-12-10 03:30:17` | `3.83%` | `66.67%` | 444 | 418 | `+70.9s` |
| `2026-12-10 02:30:17` | `3.76%` | `67.03%` | 505 | 471 | `+77.0s` |
| `2026-12-10 01:00:18` | `3.5%` | `64.24%` | 685 | 633 | `+86.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T06:30:17.767000+00:00`.*
