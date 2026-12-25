# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **BC Transit (Kelowna Regional Transit System)** in **Kelowna, BC** (Central Okanagan, British Columbia).
> **Transit System:** BC Transit | **Location:** Kelowna, BC | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:44.644000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`52.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `25` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `13` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `13` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+45.5s` (`+0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+24.0s` (`+0.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 12 | 48.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 13 | 52.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10-KEL** | 6 | 2 | 4 | **`66.67%`** | `100.0%` | `+0.1 min` |
| **Route 97-KEL** | 10 | 4 | 6 | **`60.0%`** | `100.0%` | `+1.6 min` |
| **Route 8-KEL** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+0.4 min` |
| **Route 23-KEL** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `+0.2 min` |
| **Route 11-KEL** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 97-KEL** | `+1.6 min (+96.2s)` | `+2.6 min (+155s)` | 4 | `100.0%` |
| **Route 11-KEL** | `+0.5 min (+30.5s)` | `+0.5 min (+32s)` | 2 | `100.0%` |
| **Route 8-KEL** | `+0.4 min (+25.0s)` | `+0.6 min (+36s)` | 2 | `100.0%` |
| **Route 1-KEL** | `+0.3 min (+19.0s)` | `+0.3 min (+19s)` | 1 | `100.0%` |
| **Route 23-KEL** | `+0.2 min (+13.0s)` | `+0.2 min (+13s)` | 1 | `100.0%` |
| **Route 10-KEL** | `+0.1 min (+9.0s)` | `+0.3 min (+18s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 97-KEL** | ~25.0m | ~25.0m | **`+0.0 min`** | `96.9 / 100` |
| **Route 97-KEL** | ~25.0m | ~25.0m | **`+0.0 min`** | `99.4 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2919433:16927121:16932092` | Route 97-KEL | `24:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919517:16910086:16930699` | Route 8-KEL | `24:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2918743:16915451:16931607` | Route 23-KEL | `24:24:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919585:16921931:16930089` | Route 10-KEL | `25:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919583:16909568:16930089` | Route 10-KEL | `24:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919518:16909622:16930073` | Route 8-KEL | `24:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919584:16902794:16932158` | Route 10-KEL | `25:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919434:16923487:16932205` | Route 97-KEL | `24:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919435:16922607:16930572` | Route 97-KEL | `25:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919448:16928223:16930517` | Route 97-KEL | `24:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919449:16901707:16932092` | Route 97-KEL | `25:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919447:16906192:16930572` | Route 97-KEL | `24:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2919641:16903145:16932158` | Route 10-KEL | `24:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:44` | `52.0%` | `100.0%` | 25 | 13 | `+45.5s` |
| `2026-12-25 06:30:50` | `60.0%` | `93.75%` | 40 | 17 | `+42.8s` |
| `2026-12-25 06:00:42` | `66.0%` | `100.0%` | 50 | 18 | `+55.1s` |
| `2026-12-25 05:30:43` | `65.52%` | `90.0%` | 58 | 21 | `+75.0s` |
| `2026-12-25 05:01:37` | `68.57%` | `90.91%` | 70 | 25 | `+63.0s` |
| `2026-12-25 04:30:43` | `70.24%` | `92.0%` | 84 | 25 | `+41.6s` |
| `2026-12-25 04:00:36` | `73.03%` | `91.67%` | 89 | 25 | `+18.4s` |
| `2026-12-25 03:30:44` | `72.83%` | `92.0%` | 92 | 27 | `+40.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:44.644000+00:00`.*
