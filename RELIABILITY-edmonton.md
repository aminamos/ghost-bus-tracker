# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-02T07:00:17.819000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`25.64%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`76.6%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `78` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `35` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `20` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+63.1s` (`+1.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+24.0s` (`+0.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 36 | 46.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 7 | 9.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 5.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 20 | 25.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 11 | 2 | 7 | **`63.64%`** | `0.0%` | `+0.0s` |
| **Route 004** | 18 | 6 | 7 | **`38.89%`** | `90.0%` | `+2.5 min` |
| **Route 009** | 10 | 4 | 3 | **`30.0%`** | `100.0%` | `+1.1 min` |
| **Route 002** | 13 | 5 | 3 | **`23.08%`** | `77.78%` | `+3.3 min` |
| **Route 005** | 5 | 5 | 0 | **`0.0%`** | `80.0%` | `-60.2s` |
| **Route 008** | 10 | 7 | 0 | **`0.0%`** | `44.44%` | `+0.2 min` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-188.0s` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-73.5s` |
| **Route 903** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.8 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 002** | `+3.3 min (+196.8s)` | `+10.8 min (+651s)` | 5 | `77.78%` |
| **Route 004** | `+2.5 min (+150.0s)` | `+14.3 min (+856s)` | 6 | `90.0%` |
| **Route 009** | `+1.1 min (+68.0s)` | `+3.0 min (+178s)` | 4 | `100.0%` |
| **Route 903** | `+0.8 min (+50.0s)` | `+1.4 min (+87s)` | 2 | `100.0%` |
| **Route 008** | `+0.2 min (+9.3s)` | `+6.0 min (+362s)` | 7 | `44.44%` |
| **Route 721** | `+0.1 min (+4.0s)` | `+0.1 min (+4s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `81.2 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `88.3 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `88.8 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `86.2 / 100` |
| **Route 008** | ~29.5m | ~29.5m | **`+0.0 min`** | `90.1 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.6 / 100` |
| **Route 009** | ~44.5m | ~44.5m | **`+0.0 min`** | `96.7 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `97.3 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.0 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.7 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34224395` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224400` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224398` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220990` | Route 009 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220991` | Route 009 | `26:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219592` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219593` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219920` | Route 004 | `25:53:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220013` | Route 004 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220015` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220022` | Route 004 | `26:53:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219921` | Route 004 | `26:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34220014` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34219919` | Route 004 | `25:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34224394` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-02 07:00:17` | `25.64%` | `76.6%` | 78 | 35 | `+63.1s` |
| `2026-12-02 06:30:18` | `21.8%` | `77.32%` | 133 | 75 | `+95.1s` |
| `2026-12-02 06:00:18` | `18.45%` | `83.02%` | 206 | 113 | `+115.9s` |
| `2026-12-02 05:30:23` | `17.39%` | `85.0%` | 253 | 117 | `+124.7s` |
| `2026-12-02 05:00:18` | `19.33%` | `84.1%` | 300 | 134 | `+134.5s` |
| `2026-12-02 04:30:18` | `19.59%` | `80.07%` | 342 | 152 | `+158.6s` |
| `2026-12-02 04:00:31` | `17.78%` | `77.72%` | 450 | 233 | `+126.3s` |
| `2026-12-02 03:30:18` | `17.4%` | `80.65%` | 546 | 265 | `+119.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-02T07:00:17.819000+00:00`.*
