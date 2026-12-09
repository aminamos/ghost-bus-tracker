# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Metropolitan Transportation Authority** in **Austin, TX** (Austin–Round Rock Metropolitan Area, Texas).
> **Transit System:** CapMetro | **Location:** Austin, TX | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-09T07:00:19.005000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`97.35%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`46.34%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1927` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `159` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1876` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-26.1s` (`-0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-40.0s` (`-0.7 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 19 | 1.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 19 | 1.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 0.2% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1876 | 97.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 1 | 0.1% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 800** | 196 | 0 | 196 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 20** | 145 | 0 | 145 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 300** | 130 | 0 | 130 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 120 | 0 | 120 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 663** | 101 | 0 | 101 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 803** | 92 | 0 | 92 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10** | 89 | 0 | 89 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 383** | 73 | 0 | 73 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 271** | 72 | 0 | 72 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 333** | 66 | 0 | 66 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | `+7.7 min (+460.0s)` | `+7.7 min (+460s)` | 1 | `0.0%` |
| **Route 485** | `+1.4 min (+87.0s)` | `+4.6 min (+276s)` | 3 | `100.0%` |
| **Route 483** | `+0.4 min (+22.9s)` | `+7.5 min (+451s)` | 3 | `36.36%` |
| **Route 486** | `+0.2 min (+12.0s)` | `+3.0 min (+180s)` | 2 | `60.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `89.1 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `88.4 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `89.7 / 100` |
| **Route 486** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.2 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `93.6 / 100` |
| **Route 485** | ~35.0m | ~35.0m | **`+0.0 min`** | `94.6 / 100` |
| **Route 484** | ~45.0m | ~45.0m | **`+0.0 min`** | `95.6 / 100` |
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
| `2026-12-09 07:00:19` | `97.35%` | `46.34%` | 1927 | 159 | `-26.1s` |
| `2026-12-09 06:30:23` | `96.33%` | `60.42%` | 1937 | 189 | `-26.7s` |
| `2026-12-09 06:00:20` | `94.68%` | `53.33%` | 1956 | 229 | `-68.9s` |
| `2026-12-09 05:30:22` | `92.31%` | `49.37%` | 1976 | 247 | `+32.1s` |
| `2026-12-09 05:00:21` | `89.45%` | `54.81%` | 2009 | 251 | `+35.9s` |
| `2026-12-09 04:30:23` | `85.5%` | `56.2%` | 2055 | 259 | `+48.7s` |
| `2026-12-09 04:00:23` | `82.23%` | `65.45%` | 2094 | 262 | `+51.4s` |
| `2026-12-09 03:30:21` | `79.07%` | `65.62%` | 2136 | 260 | `+33.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:19.005000+00:00`.*
