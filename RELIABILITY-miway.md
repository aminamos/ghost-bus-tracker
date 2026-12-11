# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-11T07:00:17.765000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`89.01%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`87.5%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `537` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `54` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `478` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+63.6s` (`+1.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 7 | 1.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 0.2% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 478 | 89.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 57 | 0 | 57 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 119 | 2 | 116 | **`97.48%`** | `50.0%` | `+3.1 min` |
| **Route 1** | 88 | 3 | 84 | **`95.45%`** | `100.0%` | `+1.3 min` |
| **Route 23** | 52 | 2 | 49 | **`94.23%`** | `100.0%` | `-27.5s` |
| **Route 17** | 76 | 3 | 71 | **`93.42%`** | `100.0%` | `+0.3 min` |
| **Route 3** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 9** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 35** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | `+3.1 min (+184.5s)` | `+6.2 min (+369s)` | 2 | `50.0%` |
| **Route 1** | `+1.3 min (+76.5s)` | `+2.5 min (+153s)` | 3 | `100.0%` |
| **Route 17** | `+0.3 min (+21.0s)` | `+0.7 min (+42s)` | 3 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | ~10.0m | ~10.0m | **`+0.0 min`** | `69.2 / 100` |
| **Route 1** | ~15.0m | ~15.0m | **`+0.0 min`** | `91.5 / 100` |
| **Route 17** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.2 / 100` |
| **Route 23** | ~25.0m | ~25.0m | **`+0.0 min`** | `98.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30801072` | Route 103 | `07:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801068` | Route 103 | `09:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801054` | Route 103 | `15:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801071` | Route 103 | `07:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801045` | Route 103 | `24:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801044` | Route 103 | `22:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801042` | Route 103 | `20:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801043` | Route 103 | `18:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801041` | Route 103 | `16:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801083` | Route 103 | `12:09:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801082` | Route 103 | `09:59:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801078` | Route 103 | `06:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801058` | Route 103 | `25:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801055` | Route 103 | `23:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30801059` | Route 103 | `21:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-11 07:00:17` | `89.01%` | `87.5%` | 537 | 54 | `+63.6s` |
| `2026-12-11 06:30:18` | `84.66%` | `57.14%` | 567 | 80 | `-73.7s` |
| `2026-12-11 06:00:17` | `82.99%` | `82.35%` | 582 | 89 | `-29.3s` |
| `2026-12-11 05:30:24` | `13.04%` | `50.0%` | 115 | 99 | `-85.2s` |
| `2026-12-11 05:00:17` | `13.87%` | `75.0%` | 137 | 117 | `+4.8s` |
| `2026-12-11 04:30:23` | `17.65%` | `50.0%` | 153 | 127 | `-8.4s` |
| `2026-12-11 04:00:18` | `19.08%` | `69.23%` | 173 | 139 | `-38.1s` |
| `2026-12-11 03:30:17` | `21.35%` | `66.67%` | 192 | 150 | `-49.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-11T07:00:17.765000+00:00`.*
