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
| **Route 20** | 126 | 0 | 126 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 663** | 101 | 0 | 101 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 5** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 383** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 322** | 67 | 0 | 67 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 392** | 67 | 0 | 67 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 311** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 271** | 43 | 0 | 43 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 670** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 18** | 35 | 0 | 35 | **`100.0%`** | `0.0%` | `N/A` |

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
| **Route 486** | `-0.7 min (-39.3s)` | `+1.4 min (+86s)` | 1 | `33.33%` |
| **Route 485** | `-0.8 min (-45.0s)` | `-0.0 min (-2s)` | 2 | `50.0%` |
| **Route 7** | `-1.2 min (-72.0s)` | `-1.2 min (-72s)` | 1 | `0.0%` |
| **Route 3** | `-1.5 min (-89.0s)` | `-0.3 min (-19s)` | 2 | `50.0%` |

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
| `2026-12-13 06:00:35` | `94.15%` | `68.0%` | 1538 | 160 | `+97.3s` |
| `2026-12-13 05:30:23` | `91.61%` | `64.29%` | 1585 | 187 | `+83.8s` |
| `2026-12-13 05:00:19` | `88.02%` | `68.37%` | 1644 | 193 | `+96.4s` |
| `2026-12-13 04:30:21` | `84.31%` | `65.29%` | 1714 | 195 | `+116.0s` |
| `2026-12-13 04:00:22` | `80.54%` | `62.99%` | 1768 | 196 | `+133.2s` |
| `2026-12-13 03:30:24` | `77.52%` | `65.91%` | 1828 | 201 | `+149.7s` |
| `2026-12-13 03:00:25` | `75.09%` | `69.84%` | 1863 | 207 | `+208.4s` |
| `2026-12-13 02:30:23` | `73.24%` | `65.48%` | 1872 | 221 | `+192.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T06:30:25.403000+00:00`.*
