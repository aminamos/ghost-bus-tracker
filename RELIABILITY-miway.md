# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-29T07:00:20.022000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`92.55%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`42.86%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `376` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `27` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `348` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+39.0s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-33.0s` (`-0.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 3 | 0.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 0.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 0.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 348 | 92.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 17** | 56 | 0 | 56 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 35** | 54 | 0 | 54 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 101** | 41 | 0 | 41 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 39 | 0 | 39 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 23** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 68 | 3 | 65 | **`95.59%`** | `50.0%` | `-40.5s` |
| **Route 1** | 61 | 5 | 55 | **`90.16%`** | `40.0%` | `+1.2 min` |
| **Route 3** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 26** | 5 | 5 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 36** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | `+1.2 min (+70.8s)` | `+14.2 min (+854s)` | 5 | `40.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | ~20.0m | ~20.0m | **`+0.0 min`** | `66.3 / 100` |
| **Route 2** | ~16.0m | ~16.0m | **`+0.0 min`** | `85.6 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30798995` | Route 35 | `12:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798698` | Route 23 | `14:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798710` | Route 23 | `12:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798717` | Route 23 | `11:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798709` | Route 23 | `12:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798738` | Route 23 | `14:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798692` | Route 23 | `18:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798739` | Route 23 | `16:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798742` | Route 23 | `21:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798719` | Route 23 | `10:44:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798722` | Route 23 | `09:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798696` | Route 23 | `15:46:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798716` | Route 23 | `20:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798712` | Route 23 | `18:26:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30798713` | Route 23 | `16:54:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:20` | `92.55%` | `42.86%` | 376 | 27 | `+39.0s` |
| `2026-11-29 06:30:20` | `87.56%` | `50.0%` | 402 | 49 | `-29.5s` |
| `2026-11-29 06:00:17` | `85.61%` | `62.5%` | 417 | 60 | `+21.1s` |
| `2026-11-29 05:30:17` | `17.05%` | `63.64%` | 88 | 71 | `+49.2s` |
| `2026-11-29 05:00:20` | `18.92%` | `91.67%` | 111 | 88 | `+32.5s` |
| `2026-11-29 04:30:18` | `21.6%` | `80.0%` | 125 | 98 | `-1.9s` |
| `2026-11-29 04:00:20` | `22.52%` | `40.0%` | 151 | 116 | `+30.3s` |
| `2026-11-29 03:30:18` | `23.7%` | `41.18%` | 173 | 129 | `-83.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:20.022000+00:00`.*
