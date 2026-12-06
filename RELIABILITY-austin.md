# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Metropolitan Transportation Authority** in **Austin, TX** (Austin–Round Rock Metropolitan Area, Texas).
> **Transit System:** CapMetro | **Location:** Austin, TX | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:18.246000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`96.32%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`72.22%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1358` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `110` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1308` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+51.4s` (`+0.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+17.5s` (`+0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 13 | 1.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 0.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 0.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1308 | 96.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 3 | 0.2% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 126 | 0 | 126 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 300** | 118 | 0 | 118 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 7** | 118 | 0 | 118 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 800** | 117 | 0 | 117 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10** | 88 | 0 | 88 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 803** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3** | 66 | 0 | 66 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 66 | 0 | 66 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 383** | 65 | 0 | 65 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 392** | 65 | 0 | 65 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 485** | `+3.3 min (+197.8s)` | `+11.7 min (+704s)` | 3 | `75.0%` |
| **Route 483** | `+0.4 min (+21.3s)` | `+7.1 min (+428s)` | 2 | `57.14%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 485** | ~35.0m | ~35.0m | **`+0.0 min`** | `86.0 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `87.8 / 100` |
| **Route 483** | ~60.0m | ~60.0m | **`+0.0 min`** | `94.4 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `96.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `3005870_16011` | Route 483 | `27:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005922_16157` | Route 485 | `27:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005837_15836` | Route 481 | `27:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005876_15958` | Route 483 | `27:22:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005923_16163` | Route 485 | `27:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2999804_4043` | Route 20 | `05:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2998013_0076` | Route 1 | `05:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2998359_1384` | Route 10 | `05:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3001446_7406` | Route 300 | `05:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3000943_5911` | Route 3 | `05:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2999805_4044` | Route 20 | `05:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3010537_22394` | Route 7 | `05:49:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3010595_21859` | Route 7 | `05:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3003816_11452` | Route 333 | `05:53:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3012046_25571` | Route 803 | `05:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:18` | `96.32%` | `72.22%` | 1358 | 110 | `+51.4s` |
| `2026-12-06 06:30:19` | `95.77%` | `81.82%` | 1370 | 138 | `+4.6s` |
| `2026-12-06 06:00:21` | `93.53%` | `57.89%` | 1407 | 168 | `+11.4s` |
| `2026-12-06 05:30:18` | `91.09%` | `60.0%` | 1448 | 190 | `+85.3s` |
| `2026-12-06 05:00:18` | `87.93%` | `70.0%` | 1499 | 203 | `+138.8s` |
| `2026-12-06 04:30:17` | `84.8%` | `66.32%` | 1553 | 206 | `+127.3s` |
| `2026-12-06 04:00:19` | `80.98%` | `65.35%` | 1609 | 208 | `+118.7s` |
| `2026-12-06 03:30:19` | `78.38%` | `74.17%` | 1642 | 214 | `+109.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:18.246000+00:00`.*
