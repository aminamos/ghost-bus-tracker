# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** ⚪ **NO DATA (NO SCHEDULED TRIPS IN FEED)** | **Last Scan:** `2026-12-23T07:00:36.282000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`N/A`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`73.08%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `44` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `30` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+122.3s` (`+2.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+150.0s` (`+2.5 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 19 | 43.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 4 | 9.1% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 4.5% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 2.3% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 14 | 31.8% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19948** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-240.0s` |
| **Route 19962** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+7.5 min` |
| **Route 19974** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |
| **Route 19953** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+8.0 min` |
| **Route 19972** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-90.0s` |
| **Route 19986** | 3 | 3 | 0 | **`0.0%`** | `50.0%` | `+6.5 min` |
| **Route 20005** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19991** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |
| **Route 19987** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+4.0 min` |
| **Route UNKNOWN** | 14 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19953** | `+8.0 min (+480.0s)` | `+8.0 min (+480s)` | 2 | `0.0%` |
| **Route 19962** | `+7.5 min (+450.0s)` | `+16.0 min (+960s)` | 2 | `50.0%` |
| **Route 19986** | `+6.5 min (+390.0s)` | `+8.0 min (+480s)` | 3 | `50.0%` |
| **Route 19945** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 1 | `100.0%` |
| **Route 19971** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 1 | `100.0%` |
| **Route 19978** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 1 | `100.0%` |
| **Route 19987** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 19973** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 1 | `100.0%` |
| **Route 19974** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 19991** | `+3.0 min (+180.0s)` | `+3.0 min (+180s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19972** | ~4.0m | ~4.0m | **`+0.0 min`** | `37.5 / 100` |
| **Route 19948** | ~22.0m | ~22.0m | **`+0.0 min`** | `86.4 / 100` |
| **Route 19986** | ~17.5m | ~17.5m | **`+0.0 min`** | `91.4 / 100` |
| **Route 20005** | ~1.0m | ~1.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 19991** | ~11.0m | ~11.0m | **`+0.0 min`** | `100.0 / 100` |
| **Route 19987** | ~16.0m | ~16.0m | **`+0.0 min`** | `100.0 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:36` | `N/A` | `73.08%` | 44 | 30 | `+122.3s` |
| `2026-12-23 06:31:18` | `N/A` | `70.59%` | 74 | 60 | `+81.2s` |
| `2026-12-23 06:00:36` | `0.0%` | `87.27%` | 83 | 69 | `+113.5s` |
| `2026-12-23 05:30:34` | `0.0%` | `81.97%` | 73 | 73 | `+46.2s` |
| `2026-12-23 05:01:05` | `0.0%` | `79.69%` | 83 | 79 | `+69.4s` |
| `2026-12-23 04:30:35` | `0.0%` | `84.38%` | 80 | 75 | `+127.5s` |
| `2026-12-23 04:00:50` | `0.0%` | `70.83%` | 94 | 89 | `+115.0s` |
| `2026-12-23 03:30:36` | `0.0%` | `84.42%` | 87 | 87 | `+161.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:36.282000+00:00`.*
