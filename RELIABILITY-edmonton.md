# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-08T07:00:19.780000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`25.64%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`82.61%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `78` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `35` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `20` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+34.1s` (`+0.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+21.5s` (`+0.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 38 | 48.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 6 | 7.7% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 2.6% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 20 | 25.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 10 | 1 | 7 | **`70.0%`** | `0.0%` | `+0.0s` |
| **Route 004** | 11 | 5 | 4 | **`36.36%`** | `100.0%` | `+1.2 min` |
| **Route 009** | 12 | 5 | 3 | **`25.0%`** | `100.0%` | `+0.9 min` |
| **Route 002** | 13 | 5 | 3 | **`23.08%`** | `100.0%` | `+1.1 min` |
| **Route 008** | 15 | 7 | 3 | **`20.0%`** | `88.89%` | `+0.2 min` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-93.5s` |
| **Route 005** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `-62.8s` |
| **Route 901** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `-134.0s` |
| **Route 903** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+3.8 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 109** | `+5.0 min (+302.0s)` | `+5.0 min (+302s)` | 1 | `0.0%` |
| **Route 903** | `+3.8 min (+230.5s)` | `+7.3 min (+438s)` | 2 | `50.0%` |
| **Route 004** | `+1.2 min (+75.0s)` | `+3.0 min (+181s)` | 5 | `100.0%` |
| **Route 002** | `+1.1 min (+67.7s)` | `+4.3 min (+259s)` | 5 | `100.0%` |
| **Route 009** | `+0.9 min (+51.9s)` | `+2.5 min (+148s)` | 5 | `100.0%` |
| **Route 918A** | `+0.3 min (+20.0s)` | `+0.3 min (+20s)` | 1 | `100.0%` |
| **Route 008** | `+0.2 min (+9.9s)` | `+3.8 min (+226s)` | 7 | `88.89%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.1 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.2 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.7 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `95.2 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.3 / 100` |
| **Route 009** | ~29.0m | ~29.0m | **`+0.0 min`** | `97.1 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.1 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.9 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.5 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34220989` | Route 009 | `25:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220629` | Route 008 | `26:41:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220627` | Route 008 | `25:41:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220628` | Route 008 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220990` | Route 009 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220991` | Route 009 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219593` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219592` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220013` | Route 004 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220014` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220015` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220012` | Route 004 | `25:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224398` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224395` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224400` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 07:00:19` | `25.64%` | `82.61%` | 78 | 35 | `+34.1s` |
| `2026-12-08 06:30:23` | `23.13%` | `80.68%` | 134 | 72 | `+54.9s` |
| `2026-12-08 06:00:20` | `20.59%` | `82.99%` | 204 | 109 | `+138.7s` |
| `2026-12-08 05:30:23` | `18.56%` | `88.24%` | 264 | 119 | `+80.3s` |
| `2026-12-08 05:00:24` | `20.52%` | `84.65%` | 307 | 131 | `+201.6s` |
| `2026-12-08 04:30:32` | `21.16%` | `87.45%` | 345 | 145 | `+169.6s` |
| `2026-12-08 04:00:19` | `20.39%` | `82.68%` | 461 | 229 | `+105.0s` |
| `2026-12-08 03:30:20` | `18.83%` | `86.05%` | 547 | 261 | `+63.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:19.780000+00:00`.*
