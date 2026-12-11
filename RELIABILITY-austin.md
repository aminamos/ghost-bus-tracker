# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Metropolitan Transportation Authority** in **Austin, TX** (Austin–Round Rock Metropolitan Area, Texas).
> **Transit System:** CapMetro | **Location:** Austin, TX | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-11T07:00:21.068000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`97.19%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`57.14%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `2062` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `167` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2004` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+248.0s` (`+4.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-2.5s` (`-0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 16 | 0.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 7 | 0.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 0.1% |
| 🔴 **Severe Delay** | Over 15m late | 2 | 0.1% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 2004 | 97.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 15 | 0.7% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 145 | 0 | 145 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 7** | 130 | 0 | 130 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 300** | 130 | 0 | 130 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 120 | 0 | 120 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 663** | 101 | 0 | 101 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 803** | 92 | 0 | 92 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10** | 89 | 0 | 89 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 383** | 73 | 0 | 73 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5** | 73 | 0 | 73 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 271** | 72 | 0 | 72 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 486** | `+17.9 min (+1073.2s)` | `+53.8 min (+3228s)` | 2 | `50.0%` |
| **Route 800** | `+6.5 min (+391.0s)` | `+6.5 min (+391s)` | 1 | `0.0%` |
| **Route 481** | `+1.2 min (+70.9s)` | `+8.3 min (+497s)` | 2 | `66.67%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 486** | ~30.0m | ~30.0m | **`+0.1 min`** | `33.0 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `84.9 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `89.4 / 100` |
| **Route 483** | ~45.0m | ~45.0m | **`+0.0 min`** | `99.3 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.7 / 100` |
| **Route 485** | ~35.0m | ~35.0m | **`+0.0 min`** | `98.9 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `3014943_21698` | Route 7 | `23:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005827_15869` | Route 481 | `27:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005856_15994` | Route 483 | `27:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005977_16237` | Route 486 | `27:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005911_16142` | Route 485 | `27:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3005826_15853` | Route 481 | `27:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2999483_3675` | Route 20 | `03:54:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3014878_21711` | Route 7 | `04:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3014944_0948` | Route 10 | `04:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2998893_1882` | Route 18 | `04:24:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3014813_21980` | Route 7 | `04:28:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2999482_3676` | Route 20 | `04:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2997877_0014` | Route 1 | `04:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3001189_6959` | Route 300 | `04:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `3003095_10381` | Route 324 | `04:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-11 07:00:21` | `97.19%` | `57.14%` | 2062 | 167 | `+248.0s` |
| `2026-12-11 06:30:28` | `96.23%` | `60.53%` | 2071 | 192 | `+74.1s` |
| `2026-12-11 06:00:21` | `94.21%` | `51.92%` | 2090 | 221 | `+57.6s` |
| `2026-12-11 05:30:26` | `92.12%` | `46.91%` | 2107 | 244 | `+14.2s` |
| `2026-12-11 05:00:23` | `89.4%` | `63.96%` | 2141 | 258 | `-22.7s` |
| `2026-12-11 04:30:24` | `86.03%` | `64.58%` | 2183 | 263 | `+25.3s` |
| `2026-12-11 04:00:19` | `83.27%` | `65.48%` | 2218 | 268 | `+9.7s` |
| `2026-12-11 03:30:19` | `80.24%` | `63.9%` | 2257 | 271 | `+20.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-11T07:00:21.068000+00:00`.*
