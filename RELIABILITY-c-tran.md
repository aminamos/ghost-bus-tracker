# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **C-TRAN** in **Vancouver, WA** (Clark County, Washington).
> **Transit System:** C-TRAN | **Location:** Vancouver, WA | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-25T07:00:42.749000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`93.33%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `30` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `11` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+15.0s` (`+0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 28 | 93.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 2 | 6.7% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 050** | 5 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.6 min` |
| **Route 051** | 5 | 3 | 0 | **`0.0%`** | `60.0%` | `+0.2 min` |
| **Route 060** | 5 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |
| **Route 034** | 6 | 2 | 0 | **`0.0%`** | `100.0%` | `-8.0s` |
| **Route 071** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `-2.0s` |
| **Route 067** | 4 | 1 | 0 | **`0.0%`** | `100.0%` | `-8.0s` |
| **Route 065** | 3 | 1 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 065** | `+1.0 min (+59.0s)` | `+3.0 min (+177s)` | 1 | `100.0%` |
| **Route 050** | `+0.6 min (+34.4s)` | `+1.5 min (+92s)` | 2 | `100.0%` |
| **Route 060** | `+0.4 min (+22.4s)` | `+0.9 min (+56s)` | 1 | `100.0%` |
| **Route 051** | `+0.2 min (+14.8s)` | `+3.8 min (+225s)` | 3 | `60.0%` |
| **Route 071** | `-0.0 min (-2.0s)` | `-0.0 min (-2s)` | 1 | `100.0%` |
| **Route 034** | `-0.1 min (-8.0s)` | `+0.8 min (+47s)` | 2 | `100.0%` |
| **Route 067** | `-0.1 min (-8.0s)` | `-0.1 min (-8s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 051** | ~15.0m | ~15.0m | **`+0.0 min`** | `79.9 / 100` |
| **Route 065** | ~15.0m | ~15.0m | **`+0.0 min`** | `90.7 / 100` |
| **Route 050** | ~14.5m | ~14.5m | **`+0.0 min`** | `96.1 / 100` |
| **Route 060** | ~15.5m | ~15.5m | **`+0.0 min`** | `97.1 / 100` |
| **Route 034** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.4 / 100` |
| **Route 071** | ~22.0m | ~22.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 067** | ~13.0m | ~13.0m | **`+0.0 min`** | `100.0 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:42` | `0.0%` | `93.33%` | 30 | 11 | `+15.0s` |
| `2026-12-25 06:30:50` | `8.82%` | `96.77%` | 34 | 11 | `+32.0s` |
| `2026-12-25 06:00:40` | `0.0%` | `86.05%` | 44 | 18 | `+34.7s` |
| `2026-12-25 05:30:40` | `0.0%` | `92.0%` | 52 | 23 | `+45.5s` |
| `2026-12-25 05:01:21` | `7.69%` | `83.33%` | 81 | 35 | `+10.4s` |
| `2026-12-25 04:30:36` | `0.0%` | `90.22%` | 95 | 38 | `+31.0s` |
| `2026-12-25 04:00:36` | `0.92%` | `83.33%` | 111 | 42 | `+12.8s` |
| `2026-12-25 03:30:38` | `4.27%` | `83.04%` | 117 | 48 | `+6.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:42.749000+00:00`.*
