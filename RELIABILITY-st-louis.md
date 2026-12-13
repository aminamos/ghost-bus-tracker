# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-12T06:30:17.916000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`80.43%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `75` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `61` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+75.7s` (`+1.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+60.0s` (`+1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 37 | 49.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 7 | 9.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 2.7% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 14 | 18.7% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19951** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route 19953** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.5 min` |
| **Route 19982** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route 19972** | 4 | 4 | 0 | **`0.0%`** | `33.33%` | `-80.0s` |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+12.0 min` |
| **Route 19981** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 19979** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.3 min` |
| **Route 19956** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19969** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.0 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20005** | `+12.0 min (+720.0s)` | `+12.0 min (+720s)` | 2 | `0.0%` |
| **Route 19991** | `+5.0 min (+300.0s)` | `+5.0 min (+300s)` | 1 | `100.0%` |
| **Route 19962** | `+4.5 min (+270.0s)` | `+6.0 min (+360s)` | 2 | `50.0%` |
| **Route 19970** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 1 | `100.0%` |
| **Route 19961** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 19986** | `+3.7 min (+220.0s)` | `+5.0 min (+300s)` | 4 | `100.0%` |
| **Route 19953** | `+3.5 min (+210.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 19978** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19974** | `+2.5 min (+150.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 19969** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19976** | ~2.0m | ~2.0m | **`+0.0 min`** | `0.0 / 100` |
| **Route 19972** | ~4.0m | ~4.0m | **`+0.0 min`** | `57.5 / 100` |
| **Route 19953** | ~1.0m | ~1.0m | **`+0.0 min`** | `50.0 / 100` |
| **Route 19986** | ~5.0m | ~5.0m | **`+0.0 min`** | `81.1 / 100` |
| **Route 19974** | ~16.0m | ~16.0m | **`+0.0 min`** | `90.6 / 100` |
| **Route 19945** | ~15.0m | ~15.0m | **`+0.0 min`** | `96.7 / 100` |
| **Route 19981** | ~1410.0m | ~1410.0m | **`+0.0 min`** | `99.9 / 100` |
| **Route 19979** | ~712.0m | ~712.0m | **`+0.0 min`** | `99.9 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-13 06:00:56` | `0.0%` | `72.55%` | 88 | 61 | `+64.7s` |
| `2026-12-13 05:30:39` | `0.0%` | `84.31%` | 77 | 60 | `+115.3s` |
| `2026-12-13 05:00:18` | `0.0%` | `75.86%` | 85 | 65 | `+140.7s` |
| `2026-12-13 04:30:19` | `0.0%` | `72.41%` | 90 | 67 | `+193.4s` |
| `2026-12-13 04:00:21` | `0.0%` | `79.03%` | 111 | 73 | `+162.6s` |
| `2026-12-13 03:30:24` | `0.0%` | `80.33%` | 118 | 76 | `+168.2s` |
| `2026-12-13 03:00:25` | `0.0%` | `72.13%` | 119 | 73 | `+163.3s` |
| `2026-12-13 02:30:22` | `0.0%` | `74.6%` | 125 | 72 | `+212.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T06:30:17.916000+00:00`.*
