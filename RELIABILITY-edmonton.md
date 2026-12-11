# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-11T07:00:17.689000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`15.79%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`73.47%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `76` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `38` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `12` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+10.5s` (`+0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+13.0s` (`+0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 36 | 47.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 11 | 14.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 2.6% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 12 | 15.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 8 | 2 | 3 | **`37.5%`** | `0.0%` | `+0.0s` |
| **Route 009** | 12 | 5 | 3 | **`25.0%`** | `66.67%` | `+0.6 min` |
| **Route 002** | 13 | 5 | 3 | **`23.08%`** | `50.0%` | `-79.1s` |
| **Route 004** | 14 | 6 | 3 | **`21.43%`** | `100.0%` | `+0.9 min` |
| **Route 008** | 10 | 6 | 0 | **`0.0%`** | `87.5%` | `+0.9 min` |
| **Route 005** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `+1.9 min` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.5 min` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-101.0s` |
| **Route 903** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.1 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 903** | `+2.1 min (+129.0s)` | `+3.6 min (+219s)` | 2 | `100.0%` |
| **Route 005** | `+1.9 min (+114.2s)` | `+7.6 min (+456s)` | 4 | `75.0%` |
| **Route 909** | `+1.2 min (+74.0s)` | `+1.2 min (+74s)` | 1 | `100.0%` |
| **Route 004** | `+0.9 min (+51.8s)` | `+2.9 min (+176s)` | 6 | `100.0%` |
| **Route 008** | `+0.9 min (+51.6s)` | `+3.8 min (+228s)` | 6 | `87.5%` |
| **Route 009** | `+0.6 min (+34.5s)` | `+7.3 min (+438s)` | 5 | `66.67%` |
| **Route 901** | `+0.5 min (+27.5s)` | `+3.0 min (+182s)` | 2 | `50.0%` |
| **Route 918A** | `+0.3 min (+18.0s)` | `+0.3 min (+18s)` | 1 | `100.0%` |
| **Route 721** | `+0.2 min (+13.0s)` | `+0.2 min (+13s)` | 1 | `100.0%` |
| **Route A16** | `+0.1 min (+3.0s)` | `+0.1 min (+3s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `79.4 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `88.7 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.9 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.7 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.6 / 100` |
| **Route 009** | ~29.0m | ~29.0m | **`+0.0 min`** | `95.7 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.7 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.6 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.8 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `99.8 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34219593` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219592` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220014` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220015` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220013` | Route 004 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220990` | Route 009 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220991` | Route 009 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219594` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224395` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224394` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224396` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220989` | Route 009 | `25:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-11 07:00:17` | `15.79%` | `73.47%` | 76 | 38 | `+10.5s` |
| `2026-12-11 06:30:18` | `16.0%` | `78.26%` | 125 | 73 | `+25.0s` |
| `2026-12-11 06:00:17` | `13.47%` | `81.41%` | 193 | 111 | `+83.5s` |
| `2026-12-11 05:30:22` | `12.35%` | `91.09%` | 243 | 118 | `+54.0s` |
| `2026-12-11 05:00:17` | `12.98%` | `90.83%` | 285 | 133 | `+68.2s` |
| `2026-12-11 04:30:23` | `14.7%` | `88.42%` | 313 | 144 | `+65.3s` |
| `2026-12-11 04:00:18` | `12.03%` | `87.04%` | 424 | 230 | `+47.8s` |
| `2026-12-11 03:30:17` | `11.29%` | `83.14%` | 505 | 261 | `+35.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-11T07:00:17.689000+00:00`.*
