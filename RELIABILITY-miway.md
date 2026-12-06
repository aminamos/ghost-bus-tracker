# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:17.884000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`90.18%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`50.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `326` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `31` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `294` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+132.1s` (`+2.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-20.0s` (`-0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 4 | 1.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 2 | 0.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 0.6% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 294 | 90.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 41 | 0 | 41 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 39 | 0 | 39 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 23** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 17** | 57 | 1 | 56 | **`98.25%`** | `100.0%` | `+2.5 min` |
| **Route 2** | 68 | 3 | 65 | **`95.59%`** | `0.0%` | `+2.9 min` |
| **Route 1** | 61 | 5 | 55 | **`90.16%`** | `60.0%` | `+1.9 min` |
| **Route 48** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 9** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 3** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 61** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | `+2.9 min (+172.0s)` | `+7.6 min (+457s)` | 3 | `0.0%` |
| **Route 17** | `+2.5 min (+148.0s)` | `+2.5 min (+148s)` | 1 | `100.0%` |
| **Route 1** | `+1.9 min (+113.0s)` | `+13.9 min (+832s)` | 5 | `60.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | ~20.0m | ~20.0m | **`+0.0 min`** | `69.6 / 100` |
| **Route 2** | ~16.0m | ~16.0m | **`+0.0 min`** | `70.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30798419` | Route 17 | `05:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798412` | Route 17 | `11:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798420` | Route 17 | `12:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798413` | Route 17 | `13:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798408` | Route 17 | `06:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798415` | Route 17 | `14:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798416` | Route 17 | `06:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798418` | Route 17 | `07:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798414` | Route 17 | `08:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798417` | Route 17 | `09:59:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798422` | Route 17 | `18:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798425` | Route 17 | `19:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798410` | Route 17 | `06:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798406` | Route 17 | `07:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798377` | Route 17 | `17:33:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:17` | `90.18%` | `50.0%` | 326 | 31 | `+132.1s` |
| `2026-12-06 06:30:18` | `86.42%` | `50.0%` | 346 | 48 | `+81.5s` |
| `2026-12-06 06:00:18` | `83.24%` | `50.0%` | 364 | 61 | `+15.3s` |
| `2026-12-06 05:30:17` | `17.86%` | `75.0%` | 84 | 69 | `+70.9s` |
| `2026-12-06 05:00:18` | `18.87%` | `88.89%` | 106 | 86 | `+74.2s` |
| `2026-12-06 04:30:17` | `20.49%` | `66.67%` | 122 | 98 | `+93.9s` |
| `2026-12-06 04:00:18` | `21.23%` | `54.55%` | 146 | 114 | `+73.1s` |
| `2026-12-06 03:30:18` | `23.21%` | `55.56%` | 168 | 129 | `-47.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.884000+00:00`.*
