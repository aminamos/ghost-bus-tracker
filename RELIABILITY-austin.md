# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Metropolitan Transportation Authority** in **Austin, TX** (Austin–Round Rock Metropolitan Area, Texas).
> **Transit System:** CapMetro | **Location:** Austin, TX | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-25T07:00:23.795000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`47.83%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `994` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `117` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-59.0s` (`-1.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-73.0s` (`-1.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 11 | 1.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 12 | 1.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 9 | 0.9% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 1** | 68 | 1 | 0 | **`0.0%`** | `0.0%` | `-174.0s` |
| **Route 3** | 67 | 1 | 0 | **`0.0%`** | `0.0%` | `-242.0s` |
| **Route 7** | 67 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 800** | 59 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 837** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 483** | 13 | 3 | 0 | **`0.0%`** | `44.44%` | `-57.3s` |
| **Route 481** | 14 | 3 | 0 | **`0.0%`** | `71.43%` | `+0.2 min` |
| **Route 486** | 13 | 1 | 0 | **`0.0%`** | `40.0%` | `-98.8s` |
| **Route 485** | 8 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 484** | 6 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 481** | `+0.2 min (+9.9s)` | `+3.1 min (+188s)` | 3 | `71.43%` |
| **Route 483** | `-1.0 min (-57.3s)` | `+0.1 min (+8s)` | 3 | `44.44%` |
| **Route 486** | `-1.6 min (-98.8s)` | `+0.5 min (+32s)` | 1 | `40.0%` |
| **Route 1** | `-2.9 min (-174.0s)` | `-2.9 min (-174s)` | 1 | `0.0%` |
| **Route 3** | `-4.0 min (-242.0s)` | `-4.0 min (-242s)` | 1 | `0.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `93.8 / 100` |
| **Route 486** | ~60.0m | ~60.0m | **`+0.0 min`** | `97.0 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.0 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.2 / 100` |
| **Route 486** | ~60.0m | ~60.0m | **`+0.0 min`** | `99.6 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:23` | `0.0%` | `47.83%` | 994 | 117 | `-59.0s` |
| `2026-12-25 06:30:18` | `0.0%` | `48.48%` | 1023 | 152 | `-88.8s` |
| `2026-12-25 06:00:18` | `0.0%` | `54.9%` | 1054 | 191 | `-63.4s` |
| `2026-12-25 05:30:20` | `0.0%` | `51.35%` | 1104 | 213 | `-61.4s` |
| `2026-12-25 05:00:20` | `0.0%` | `62.0%` | 1159 | 225 | `-53.2s` |
| `2026-12-25 04:30:18` | `0.0%` | `61.21%` | 1225 | 235 | `-47.5s` |
| `2026-12-25 04:00:18` | `0.0%` | `68.03%` | 1276 | 239 | `-20.9s` |
| `2026-12-25 03:30:18` | `0.0%` | `70.69%` | 1328 | 245 | `-21.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:23.795000+00:00`.*
