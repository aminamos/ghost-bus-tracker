# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-03T07:00:25.838000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`91.4%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`75.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `651` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `51` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `595` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-6.9s` (`-0.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 9 | 1.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 0.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 595 | 91.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 68 | 0 | 68 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 90** | 63 | 0 | 63 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 57 | 0 | 57 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10** | 5 | 0 | 5 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 20** | 4 | 0 | 4 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 132 | 2 | 129 | **`97.73%`** | `66.67%` | `+0.6 min` |
| **Route 1** | 88 | 3 | 84 | **`95.45%`** | `50.0%` | `-70.5s` |
| **Route 17** | 87 | 3 | 82 | **`94.25%`** | `100.0%` | `+0.3 min` |
| **Route 23** | 52 | 2 | 49 | **`94.23%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | `+0.6 min (+34.3s)` | `+4.4 min (+263s)` | 2 | `66.67%` |
| **Route 3** | `+0.4 min (+24.0s)` | `+0.4 min (+24s)` | 3 | `100.0%` |
| **Route 17** | `+0.3 min (+17.7s)` | `+1.2 min (+72s)` | 3 | `100.0%` |
| **Route 7** | `+0.1 min (+6.0s)` | `+0.9 min (+56s)` | 4 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | ~10.0m | ~10.0m | **`+0.0 min`** | `86.7 / 100` |
| **Route 1** | ~15.0m | ~15.0m | **`+0.0 min`** | `92.2 / 100` |
| **Route 7** | ~35.0m | ~35.0m | **`+0.0 min`** | `97.6 / 100` |
| **Route 17** | ~20.0m | ~20.0m | **`+0.0 min`** | `99.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30730432` | Route 8 | `14:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30727509` | Route 68 | `05:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30728233` | Route 7 | `04:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30740209` | Route 7 | `04:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30728561` | Route 7 | `05:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30728230` | Route 7 | `02:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30728543` | Route 7 | `05:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30728231` | Route 7 | `03:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30740014` | Route 7 | `05:29:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30728232` | Route 7 | `03:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729778` | Route 8 | `08:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729784` | Route 8 | `11:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729775` | Route 8 | `06:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729772` | Route 8 | `04:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30729796` | Route 8 | `19:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-03 07:00:25` | `91.4%` | `75.0%` | 651 | 51 | `-6.9s` |
| `2026-12-03 06:30:18` | `87.28%` | `72.73%` | 692 | 79 | `-36.1s` |
| `2026-12-03 06:00:17` | `85.28%` | `70.59%` | 720 | 89 | `+70.9s` |
| `2026-12-03 05:30:20` | `21.97%` | `50.0%` | 132 | 100 | `+3.7s` |
| `2026-12-03 05:00:19` | `23.27%` | `56.67%` | 159 | 117 | `-3.8s` |
| `2026-12-03 04:30:20` | `28.57%` | `58.62%` | 182 | 127 | `+27.9s` |
| `2026-12-03 04:00:18` | `32.52%` | `52.0%` | 206 | 139 | `-13.5s` |
| `2026-12-03 03:30:20` | `34.33%` | `65.71%` | 233 | 150 | `+39.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T07:00:25.838000+00:00`.*
