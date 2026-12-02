# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-02T07:00:17.842000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`92.33%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`66.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `848` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `53` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `783` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-39.8s` (`-0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 8 | 0.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 4 | 0.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 783 | 92.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 90** | 65 | 0 | 65 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 57 | 0 | 57 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 135** | 28 | 0 | 28 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10** | 16 | 0 | 16 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 20** | 15 | 0 | 15 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 68** | 6 | 0 | 6 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 155 | 2 | 151 | **`97.42%`** | `100.0%` | `+0.0 min` |
| **Route 35** | 83 | 3 | 79 | **`95.18%`** | `50.0%` | `-57.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | `+0.0 min (+1.0s)` | `+0.0 min (+2s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 35** | ~15.0m | ~15.0m | **`+0.0 min`** | `93.7 / 100` |
| **Route 1** | ~15.0m | ~15.0m | **`+0.0 min`** | `93.2 / 100` |
| **Route 17** | ~20.0m | ~20.0m | **`+0.0 min`** | `95.4 / 100` |
| **Route 23** | ~25.0m | ~25.0m | **`+0.0 min`** | `97.3 / 100` |
| **Route 2** | ~10.0m | ~10.0m | **`+0.0 min`** | `99.8 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30800532` | Route 35 | `14:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800447` | Route 35 | `09:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800531` | Route 35 | `08:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800396` | Route 35 | `15:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800419` | Route 35 | `12:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800529` | Route 35 | `06:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800530` | Route 35 | `03:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800533` | Route 35 | `17:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800534` | Route 35 | `11:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800480` | Route 35 | `06:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800537` | Route 35 | `20:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800395` | Route 35 | `21:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30800397` | Route 35 | `18:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30726984` | Route 3 | `21:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30726979` | Route 3 | `20:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-02 07:00:17` | `92.33%` | `66.67%` | 848 | 53 | `-39.8s` |
| `2026-12-02 06:30:18` | `89.42%` | `72.22%` | 879 | 76 | `-51.0s` |
| `2026-12-02 06:00:18` | `87.57%` | `78.57%` | 901 | 86 | `-26.4s` |
| `2026-12-02 05:30:20` | `13.91%` | `41.67%` | 115 | 97 | `-83.4s` |
| `2026-12-02 05:00:18` | `14.71%` | `61.11%` | 136 | 113 | `-39.0s` |
| `2026-12-02 04:30:18` | `18.71%` | `40.0%` | 155 | 123 | `+921.5s` |
| `2026-12-02 04:00:31` | `22.03%` | `38.89%` | 177 | 136 | `-128.1s` |
| `2026-12-02 03:30:17` | `24.38%` | `27.27%` | 201 | 150 | `-91.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-02T07:00:17.842000+00:00`.*
