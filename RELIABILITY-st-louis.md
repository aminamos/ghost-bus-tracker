# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-04T07:00:20.049000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`62.96%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `45` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `32` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+62.2s` (`+1.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+60.0s` (`+1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 17 | 37.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 8 | 17.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 4.4% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 14 | 31.1% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-120.0s` |
| **Route 19974** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.5 min` |
| **Route 19979** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+7.0 min` |
| **Route 19972** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-30.0s` |
| **Route 19986** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+3.5 min` |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19953** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+1.0 min` |
| **Route 19991** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-30.0s` |
| **Route UNKNOWN** | 14 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19962** | `+8.0 min (+480.0s)` | `+8.0 min (+480s)` | 2 | `0.0%` |
| **Route 19979** | `+7.0 min (+420.0s)` | `+13.0 min (+780s)` | 2 | `50.0%` |
| **Route 19957** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 1 | `100.0%` |
| **Route 19986** | `+3.5 min (+210.0s)` | `+4.0 min (+240s)` | 3 | `100.0%` |
| **Route 19978** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19971** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19987** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19994** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 19974** | `+1.5 min (+90.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 19953** | `+1.0 min (+60.0s)` | `+5.0 min (+300s)` | 2 | `50.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19953** | ~1.0m | ~1.0m | **`+0.1 min`** | `0.0 / 100` |
| **Route 19979** | ~20.0m | ~20.0m | **`+0.0 min`** | `70.0 / 100` |
| **Route 19974** | ~10.0m | ~10.0m | **`+0.0 min`** | `75.0 / 100` |
| **Route 19972** | ~4.0m | ~4.0m | **`+0.0 min`** | `62.5 / 100` |
| **Route 19991** | ~11.0m | ~11.0m | **`+0.0 min`** | `77.3 / 100` |
| **Route 19948** | ~22.0m | ~22.0m | **`+0.0 min`** | `95.5 / 100` |
| **Route 19986** | ~17.5m | ~17.5m | **`+0.0 min`** | `97.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-04 07:00:20` | `0.0%` | `62.96%` | 45 | 32 | `+62.2s` |
| `2026-12-04 06:30:20` | `0.0%` | `79.55%` | 73 | 57 | `+92.7s` |
| `2026-12-04 06:00:17` | `0.0%` | `80.33%` | 88 | 73 | `+102.3s` |
| `2026-12-04 05:30:21` | `0.0%` | `80.0%` | 87 | 79 | `+167.1s` |
| `2026-12-04 05:00:21` | `0.0%` | `86.25%` | 90 | 80 | `+158.2s` |
| `2026-12-04 04:30:17` | `0.0%` | `86.08%` | 92 | 80 | `+115.4s` |
| `2026-12-04 04:00:17` | `0.0%` | `85.71%` | 96 | 88 | `+81.0s` |
| `2026-12-04 03:30:21` | `0.0%` | `88.0%` | 92 | 84 | `+117.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T07:00:20.049000+00:00`.*
