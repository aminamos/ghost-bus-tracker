# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-02T07:00:17.877000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`72.73%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `43` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `28` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+38.2s` (`+0.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 16 | 37.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 5 | 11.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 2.3% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 15 | 34.9% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-300.0s` |
| **Route 19962** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-90.0s` |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19974** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |
| **Route 19972** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route 19986** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+2.0 min` |
| **Route 19991** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.0s` |
| **Route UNKNOWN** | 15 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19979** | `+16.0 min (+960.0s)` | `+16.0 min (+960s)` | 1 | `0.0%` |
| **Route 19974** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 19986** | `+2.0 min (+120.0s)` | `+3.0 min (+180s)` | 3 | `100.0%` |
| **Route 19971** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19978** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19972** | `+1.0 min (+60.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 19953** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19992** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19987** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19972** | ~4.0m | ~4.0m | **`+0.0 min`** | `50.0 / 100` |
| **Route 19991** | ~11.0m | ~11.0m | **`+0.0 min`** | `81.8 / 100` |
| **Route 19986** | ~17.5m | ~17.5m | **`+0.0 min`** | `94.3 / 100` |
| **Route 20005** | ~1.0m | ~1.0m | **`+0.0 min`** | `100.0 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-02 07:00:17` | `0.0%` | `72.73%` | 43 | 28 | `+38.2s` |
| `2026-12-02 06:30:18` | `0.0%` | `77.78%` | 73 | 59 | `+60.0s` |
| `2026-12-02 06:00:18` | `0.0%` | `0.0%` | 15 | 0 | `+0.0s` |
| `2026-12-02 05:30:20` | `0.0%` | `71.88%` | 82 | 79 | `+106.9s` |
| `2026-12-02 05:00:18` | `0.0%` | `84.72%` | 81 | 81 | `+97.5s` |
| `2026-12-02 04:30:18` | `0.0%` | `82.61%` | 81 | 77 | `+90.4s` |
| `2026-12-02 04:00:35` | `0.0%` | `89.89%` | 89 | 89 | `+76.2s` |
| `2026-12-02 03:30:17` | `0.0%` | `82.5%` | 82 | 82 | `+99.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-02T07:00:17.877000+00:00`.*
