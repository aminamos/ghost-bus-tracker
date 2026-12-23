# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **C-TRAN** in **Vancouver, WA** (Clark County, Washington).
> **Transit System:** C-TRAN | **Location:** Vancouver, WA | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-23T07:00:48.233000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`93.33%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `30` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `11` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+67.3s` (`+1.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 28 | 93.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 3.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 3.3% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 050** | 5 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.7 min` |
| **Route 067** | 4 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 034** | 6 | 2 | 0 | **`0.0%`** | `83.33%` | `-10.0s` |
| **Route 051** | 5 | 3 | 0 | **`0.0%`** | `80.0%` | `+5.4 min` |
| **Route 060** | 5 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 071** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `-3.0s` |
| **Route 065** | 3 | 1 | 0 | **`0.0%`** | `100.0%` | `+1.1 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 051** | `+5.4 min (+324.0s)` | `+20.6 min (+1238s)` | 3 | `80.0%` |
| **Route 065** | `+1.1 min (+65.7s)` | `+3.3 min (+197s)` | 1 | `100.0%` |
| **Route 050** | `+0.7 min (+39.0s)` | `+2.1 min (+129s)` | 2 | `100.0%` |
| **Route 060** | `+0.2 min (+14.4s)` | `+0.6 min (+36s)` | 1 | `100.0%` |
| **Route 067** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 071** | `-0.1 min (-3.0s)` | `-0.1 min (-3s)` | 1 | `100.0%` |
| **Route 034** | `-0.2 min (-10.0s)` | `+1.4 min (+85s)` | 2 | `83.33%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 051** | ~15.0m | ~15.0m | **`+0.0 min`** | `48.3 / 100` |
| **Route 065** | ~15.0m | ~15.0m | **`+0.0 min`** | `89.7 / 100` |
| **Route 050** | ~14.5m | ~14.5m | **`+0.0 min`** | `94.6 / 100` |
| **Route 034** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.9 / 100` |
| **Route 067** | ~13.0m | ~13.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 060** | ~15.5m | ~15.5m | **`+0.0 min`** | `98.1 / 100` |
| **Route 071** | ~22.0m | ~22.0m | **`+0.0 min`** | `100.0 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:48` | `0.0%` | `93.33%` | 30 | 11 | `+67.3s` |
| `2026-12-23 06:31:51` | `15.15%` | `89.29%` | 33 | 12 | `+95.7s` |
| `2026-12-23 06:00:42` | `2.27%` | `81.4%` | 44 | 18 | `+78.0s` |
| `2026-12-23 05:30:36` | `3.39%` | `98.25%` | 59 | 26 | `+44.6s` |
| `2026-12-23 05:01:37` | `1.23%` | `90.0%` | 81 | 35 | `+22.1s` |
| `2026-12-23 04:30:40` | `9.47%` | `94.19%` | 95 | 39 | `+54.0s` |
| `2026-12-23 04:01:27` | `1.83%` | `94.39%` | 109 | 41 | `+72.3s` |
| `2026-12-23 03:30:38` | `2.56%` | `94.74%` | 117 | 48 | `+38.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:48.233000+00:00`.*
