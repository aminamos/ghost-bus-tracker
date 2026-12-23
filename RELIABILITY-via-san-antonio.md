# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **VIA Metropolitan Transit** in **San Antonio, TX** (San Antonio Metropolitan Area, Texas).
> **Transit System:** VIA | **Location:** San Antonio, TX | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-23T07:00:52.117000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`17.39%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `473` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `400` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+514.4s` (`+8.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+544.5s` (`+9.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 8 | 1.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 9 | 1.9% |
| 🟡 **Minor Delay** | +5m to +15m late | 24 | 5.1% |
| 🔴 **Severe Delay** | Over 15m late | 5 | 1.1% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 96** | 50 | 2 | 0 | **`0.0%`** | `50.0%` | `+10.4 min` |
| **Route 97** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+48.3 min` |
| **Route 103** | 6 | 4 | 0 | **`0.0%`** | `33.33%` | `-76.3s` |
| **Route 100** | 4 | 3 | 0 | **`0.0%`** | `75.0%` | `+2.1 min` |
| **Route 102** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+1.4 min` |
| **Route 204** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+10.8 min` |
| **Route 214** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+14.0 min` |
| **Route 230** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+13.1 min` |
| **Route 232** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+12.7 min` |
| **Route 242** | 4 | 1 | 0 | **`0.0%`** | `0.0%` | `+19.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 97** | `+48.3 min (+2898.5s)` | `+50.6 min (+3036s)` | 1 | `0.0%` |
| **Route 242** | `+19.4 min (+1161.0s)` | `+20.8 min (+1248s)` | 1 | `0.0%` |
| **Route 214** | `+14.0 min (+838.5s)` | `+14.4 min (+867s)` | 1 | `0.0%` |
| **Route 268** | `+13.2 min (+792.5s)` | `+13.9 min (+835s)` | 1 | `0.0%` |
| **Route 230** | `+13.1 min (+785.0s)` | `+14.6 min (+877s)` | 1 | `0.0%` |
| **Route 232** | `+12.7 min (+761.0s)` | `+12.8 min (+768s)` | 1 | `0.0%` |
| **Route 289** | `+11.9 min (+712.5s)` | `+12.7 min (+761s)` | 1 | `0.0%` |
| **Route 288** | `+11.6 min (+695.5s)` | `+13.1 min (+787s)` | 1 | `0.0%` |
| **Route 276** | `+10.9 min (+654.0s)` | `+10.9 min (+654s)` | 1 | `0.0%` |
| **Route 204** | `+10.8 min (+647.0s)` | `+12.2 min (+729s)` | 1 | `0.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 103** | ~25.0m | ~25.0m | **`+0.0 min`** | `82.7 / 100` |
| **Route 96** | ~50.0m | ~50.0m | **`+0.0 min`** | `88.4 / 100` |
| **Route 103** | ~25.0m | ~25.0m | **`+0.0 min`** | `95.8 / 100` |
| **Route 100** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:52` | `0.0%` | `17.39%` | 473 | 400 | `+514.4s` |
| `2026-12-23 06:00:42` | `0.0%` | `53.15%` | 540 | 401 | `+68.5s` |
| `2026-12-23 05:30:36` | `0.0%` | `54.84%` | 582 | 406 | `+12.2s` |
| `2026-12-23 04:30:40` | `0.0%` | `57.39%` | 651 | 411 | `-6.3s` |
| `2026-12-23 04:01:27` | `1.04%` | `71.95%` | 702 | 414 | `+25.2s` |
| `2026-12-23 03:30:38` | `0.0%` | `75.51%` | 744 | 420 | `+61.6s` |
| `2026-12-23 03:00:40` | `49.82%` | `65.71%` | 813 | 423 | `+62.7s` |
| `2026-12-23 02:30:42` | `44.87%` | `46.51%` | 878 | 424 | `+85.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:52.117000+00:00`.*
