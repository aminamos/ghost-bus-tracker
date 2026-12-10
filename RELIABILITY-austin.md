# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Metropolitan Transportation Authority** in **Austin, TX** (Austin–Round Rock Metropolitan Area, Texas).
> **Transit System:** CapMetro | **Location:** Austin, TX | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-10T07:00:22.155000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`97.45%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`47.5%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1999` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `143` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1948` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-26.5s` (`-0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-60.5s` (`-1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 19 | 1.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 20 | 1.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 0.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1948 | 97.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 1 | 0.1% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 145 | 0 | 145 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 300** | 130 | 0 | 130 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 120 | 0 | 120 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 663** | 101 | 0 | 101 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 803** | 92 | 0 | 92 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10** | 89 | 0 | 89 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 383** | 73 | 0 | 73 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 271** | 72 | 0 | 72 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 324** | 71 | 0 | 71 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 333** | 66 | 0 | 66 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 486** | `+3.0 min (+179.2s)` | `+14.4 min (+864s)` | 2 | `40.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 486** | ~30.0m | ~30.0m | **`+0.0 min`** | `80.0 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `89.4 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `91.7 / 100` |
| **Route 484** | ~45.0m | ~45.0m | **`+0.0 min`** | `96.9 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.3 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.3 / 100` |
| **Route 485** | ~35.0m | ~35.0m | **`+0.0 min`** | `98.8 / 100` |
| **Route 484** | ~45.0m | ~45.0m | **`+0.0 min`** | `99.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `3010891_23447` | Route 800 | `24:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005827_15869` | Route 481 | `27:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005856_15994` | Route 483 | `27:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005977_16237` | Route 486 | `27:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005911_16142` | Route 485 | `27:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005819_15791` | Route 481 | `27:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005862_15932` | Route 483 | `27:22:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005826_15853` | Route 481 | `27:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005909_16127` | Route 485 | `27:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005823_15854` | Route 481 | `27:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2999483_3675` | Route 20 | `03:54:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3014878_21711` | Route 7 | `04:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3014944_0948` | Route 10 | `04:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2998893_1882` | Route 18 | `04:24:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3014813_21980` | Route 7 | `04:28:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:22` | `97.45%` | `47.5%` | 1999 | 143 | `-26.5s` |
| `2026-12-10 06:30:24` | `96.46%` | `51.11%` | 2008 | 184 | `-84.5s` |
| `2026-12-10 06:00:23` | `94.48%` | `51.56%` | 2029 | 206 | `-51.9s` |
| `2026-12-10 05:30:19` | `92.51%` | `56.18%` | 2044 | 232 | `-22.6s` |
| `2026-12-10 05:00:20` | `89.56%` | `55.17%` | 2078 | 244 | `-30.3s` |
| `2026-12-10 04:30:22` | `85.96%` | `62.0%` | 2123 | 243 | `+15.3s` |
| `2026-12-10 04:00:24` | `82.97%` | `61.27%` | 2126 | 252 | `+39.6s` |
| `2026-12-10 03:30:22` | `80.19%` | `63.45%` | 2166 | 259 | `+7.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:22.155000+00:00`.*
