# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Metropolitan Transportation Authority** in **Austin, TX** (Austin–Round Rock Metropolitan Area, Texas).
> **Transit System:** CapMetro | **Location:** Austin, TX | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-05T07:00:20.844000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`96.49%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`45.45%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1426` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `161` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1376` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+49.1s` (`+0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-13.0s` (`-0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 10 | 0.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 8 | 0.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 0.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1376 | 96.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 2 | 0.1% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 800** | 133 | 0 | 133 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 20** | 126 | 0 | 126 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 300** | 122 | 0 | 122 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 7** | 119 | 0 | 119 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10** | 85 | 0 | 85 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 69 | 0 | 69 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 383** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 803** | 67 | 0 | 67 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 322** | 67 | 0 | 67 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 392** | 67 | 0 | 67 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 837** | `+5.5 min (+330.0s)` | `+5.5 min (+330s)` | 2 | `0.0%` |
| **Route 481** | `+3.2 min (+191.0s)` | `+10.7 min (+644s)` | 2 | `20.0%` |
| **Route 485** | `+0.2 min (+12.5s)` | `+1.3 min (+79s)` | 3 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `79.3 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `89.6 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.0 / 100` |
| **Route 485** | ~35.0m | ~35.0m | **`+0.0 min`** | `98.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `3014943_21698` | Route 7 | `23:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3010891_23447` | Route 800 | `24:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005814_15790` | Route 481 | `26:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005856_15994` | Route 483 | `27:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005911_16142` | Route 485 | `27:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005819_15791` | Route 481 | `27:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005862_15932` | Route 483 | `27:22:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005909_16127` | Route 485 | `27:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2997943_0039` | Route 1 | `04:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2997944_0040` | Route 1 | `05:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2999608_3935` | Route 20 | `05:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2997945_0041` | Route 1 | `05:33:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2998986_2082` | Route 18 | `05:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3014513_1254` | Route 10 | `05:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3014630_21741` | Route 7 | `05:41:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:20` | `96.49%` | `45.45%` | 1426 | 161 | `+49.1s` |
| `2026-12-05 06:30:22` | `94.96%` | `61.29%` | 1449 | 198 | `+4.2s` |
| `2026-12-05 06:00:18` | `92.78%` | `59.62%` | 1483 | 233 | `-3.5s` |
| `2026-12-05 05:30:19` | `89.44%` | `62.2%` | 1525 | 254 | `+23.1s` |
| `2026-12-05 04:30:19` | `81.19%` | `59.73%` | 1653 | 273 | `+29.0s` |
| `2026-12-05 04:00:21` | `77.14%` | `59.34%` | 1702 | 276 | `+38.2s` |
| `2026-12-05 03:30:20` | `73.55%` | `64.22%` | 1758 | 285 | `+13.8s` |
| `2026-12-05 03:00:19` | `72.19%` | `64.35%` | 1780 | 299 | `-13.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:20.844000+00:00`.*
