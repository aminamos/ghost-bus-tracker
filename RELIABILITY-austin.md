# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Metropolitan Transportation Authority** in **Austin, TX** (Austin–Round Rock Metropolitan Area, Texas).
> **Transit System:** CapMetro | **Location:** Austin, TX | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-12T06:30:25.403000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`95.84%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`50.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1753` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `185` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1680` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+5.5s` (`+0.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-32.0s` (`-0.5 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 23 | 1.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 18 | 1.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 5 | 0.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1680 | 95.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 10 | 0.6% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 126 | 0 | 126 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 663** | 101 | 0 | 101 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 383** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 322** | 67 | 0 | 67 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 392** | 67 | 0 | 67 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 311** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 271** | 43 | 0 | 43 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 670** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 18** | 35 | 0 | 35 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | `+3.5 min (+207.5s)` | `+7.4 min (+444s)` | 2 | `50.0%` |
| **Route 30** | `+1.4 min (+82.0s)` | `+1.4 min (+82s)` | 1 | `100.0%` |
| **Route 483** | `+1.3 min (+78.5s)` | `+14.2 min (+852s)` | 3 | `60.0%` |
| **Route 800** | `+1.0 min (+61.2s)` | `+8.0 min (+482s)` | 4 | `50.0%` |
| **Route 481** | `+0.6 min (+33.8s)` | `+7.9 min (+474s)` | 3 | `54.55%` |
| **Route 1** | `+0.2 min (+9.7s)` | `+2.0 min (+122s)` | 3 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 800** | ~15.0m | ~15.0m | **`+0.0 min`** | `72.8 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `81.3 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `86.0 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `86.3 / 100` |
| **Route 800** | ~15.0m | ~15.0m | **`+0.0 min`** | `89.9 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `92.8 / 100` |
| **Route 1** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.9 / 100` |
| **Route 486** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.0 / 100` |
| **Route 484** | ~45.0m | ~45.0m | **`+0.0 min`** | `96.5 / 100` |
| **Route 3** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `3000814_5803` | Route 3 | `23:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3011744_25242` | Route 803 | `23:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3014750_15365` | Route 4 | `24:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005976_16236` | Route 486 | `24:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005975_16227` | Route 486 | `25:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005814_15790` | Route 481 | `26:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005824_15868` | Route 481 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005855_15981` | Route 483 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005910_16126` | Route 485 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005974_16217` | Route 486 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005861_15931` | Route 483 | `26:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005822_15821` | Route 481 | `26:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005827_15869` | Route 481 | `27:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005856_15994` | Route 483 | `27:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005977_16237` | Route 486 | `27:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-12 06:30:25` | `95.84%` | `50.0%` | 1753 | 185 | `+5.5s` |
| `2026-12-12 06:00:26` | `93.53%` | `52.46%` | 1792 | 211 | `-16.0s` |
| `2026-12-12 05:30:23` | `91.17%` | `57.95%` | 1835 | 239 | `+4.9s` |
| `2026-12-12 05:00:20` | `88.06%` | `62.07%` | 1893 | 247 | `+65.6s` |
| `2026-12-12 04:30:20` | `84.74%` | `56.85%` | 1953 | 256 | `+78.0s` |
| `2026-12-12 04:00:22` | `81.26%` | `60.99%` | 1990 | 263 | `+93.3s` |
| `2026-12-12 03:30:25` | `77.92%` | `62.27%` | 2043 | 264 | `+95.0s` |
| `2026-12-12 03:00:24` | `76.2%` | `62.93%` | 2071 | 274 | `+91.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T06:30:25.403000+00:00`.*
