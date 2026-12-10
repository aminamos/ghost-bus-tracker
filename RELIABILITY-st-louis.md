# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-10T07:00:21.161000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`76.92%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `44` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `30` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+76.2s` (`+1.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+60.0s` (`+1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 20 | 45.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 6.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 6.8% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 14 | 31.8% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19953** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-120.0s` |
| **Route 19962** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+5.5 min` |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 19974** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |
| **Route 19972** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 19986** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+5.0 min` |
| **Route 19991** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route UNKNOWN** | 14 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19956** | `+8.0 min (+480.0s)` | `+8.0 min (+480s)` | 1 | `0.0%` |
| **Route 19962** | `+5.5 min (+330.0s)` | `+8.0 min (+480s)` | 2 | `50.0%` |
| **Route 20005** | `+5.0 min (+300.0s)` | `+11.0 min (+660s)` | 2 | `50.0%` |
| **Route 19971** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 1 | `100.0%` |
| **Route 19974** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 19987** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19986** | `+1.3 min (+80.0s)` | `+3.0 min (+180s)` | 3 | `100.0%` |
| **Route 19981** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |
| **Route 19991** | `+1.0 min (+60.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 19992** | `+1.0 min (+60.0s)` | `+1.0 min (+60s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20005** | ~1.0m | ~1.0m | **`+0.3 min`** | `0.0 / 100` |
| **Route 19972** | ~4.0m | ~4.0m | **`+0.0 min`** | `62.5 / 100` |
| **Route 19991** | ~11.0m | ~11.0m | **`+0.0 min`** | `81.8 / 100` |
| **Route 19986** | ~17.5m | ~17.5m | **`+0.0 min`** | `90.3 / 100` |
| **Route 19948** | ~22.0m | ~22.0m | **`+0.0 min`** | `95.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:21` | `0.0%` | `76.92%` | 44 | 30 | `+76.2s` |
| `2026-12-10 06:30:18` | `0.0%` | `73.33%` | 70 | 54 | `+28.0s` |
| `2026-12-10 06:00:18` | `0.0%` | `79.31%` | 92 | 72 | `+35.2s` |
| `2026-12-10 05:30:18` | `0.0%` | `86.89%` | 76 | 74 | `+55.1s` |
| `2026-12-10 05:00:18` | `0.0%` | `80.0%` | 82 | 82 | `+30.9s` |
| `2026-12-10 04:30:20` | `0.0%` | `81.54%` | 78 | 76 | `+120.9s` |
| `2026-12-10 04:00:21` | `0.0%` | `78.87%` | 87 | 87 | `+79.4s` |
| `2026-12-10 03:30:17` | `0.0%` | `83.87%` | 79 | 79 | `+104.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:21.161000+00:00`.*
