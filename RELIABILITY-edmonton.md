# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-01T07:00:18.552000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`23.81%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`85.42%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `84` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `39` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `20` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+54.0s` (`+0.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+41.0s` (`+0.7 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 41 | 48.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 5 | 6.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 2.4% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 20 | 23.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 11 | 2 | 7 | **`63.64%`** | `0.0%` | `+0.0s` |
| **Route 004** | 18 | 6 | 7 | **`38.89%`** | `90.0%` | `+1.6 min` |
| **Route 009** | 12 | 5 | 3 | **`25.0%`** | `100.0%` | `+0.6 min` |
| **Route 002** | 13 | 5 | 3 | **`23.08%`** | `87.5%` | `+2.8 min` |
| **Route 005** | 5 | 5 | 0 | **`0.0%`** | `80.0%` | `-19.8s` |
| **Route 008** | 12 | 9 | 0 | **`0.0%`** | `88.89%` | `+0.1 min` |
| **Route 903** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.8 min` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-75.0s` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-180.0s` |
| **Route 518** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 052** | `+4.5 min (+267.0s)` | `+4.5 min (+267s)` | 1 | `100.0%` |
| **Route 002** | `+2.8 min (+168.2s)` | `+8.4 min (+506s)` | 5 | `87.5%` |
| **Route 903** | `+2.8 min (+165.0s)` | `+4.7 min (+283s)` | 2 | `100.0%` |
| **Route 004** | `+1.6 min (+96.5s)` | `+6.7 min (+402s)` | 6 | `90.0%` |
| **Route 507** | `+0.7 min (+40.0s)` | `+0.7 min (+40s)` | 1 | `100.0%` |
| **Route 009** | `+0.6 min (+38.3s)` | `+3.8 min (+226s)` | 5 | `100.0%` |
| **Route 008** | `+0.1 min (+4.0s)` | `+4.8 min (+291s)` | 9 | `88.89%` |
| **Route 721** | `+0.0 min (+2.0s)` | `+0.0 min (+2s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `91.7 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `92.0 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `91.6 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `93.0 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.7 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.8 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `95.8 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `96.5 / 100` |
| **Route 009** | ~29.0m | ~29.0m | **`+0.0 min`** | `98.3 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34220991` | Route 009 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220990` | Route 009 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219593` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219921` | Route 004 | `26:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220022` | Route 004 | `26:53:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220013` | Route 004 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219919` | Route 004 | `25:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220015` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219920` | Route 004 | `25:53:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220014` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219592` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220989` | Route 009 | `25:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224397` | Route 511 | `25:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224396` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224394` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-01 07:00:18` | `23.81%` | `85.42%` | 84 | 39 | `+54.0s` |
| `2026-12-01 06:30:18` | `19.71%` | `86.14%` | 137 | 77 | `+34.4s` |
| `2026-12-01 06:00:20` | `18.72%` | `89.33%` | 203 | 111 | `+59.3s` |
| `2026-12-01 05:30:28` | `17.62%` | `88.14%` | 261 | 121 | `+68.5s` |
| `2026-12-01 05:00:17` | `19.41%` | `87.66%` | 304 | 134 | `+92.2s` |
| `2026-12-01 04:30:25` | `20.76%` | `83.27%` | 342 | 151 | `+80.9s` |
| `2026-12-01 04:00:31` | `19.07%` | `84.0%` | 451 | 229 | `+46.9s` |
| `2026-12-01 03:30:24` | `18.05%` | `83.8%` | 543 | 262 | `+37.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-01T07:00:18.552000+00:00`.*
