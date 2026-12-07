# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-07T07:00:18.085000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`93.37%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`84.62%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `498` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `163` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `465` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+149.7s` (`+2.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+92.0s` (`+1.5 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 11 | 2.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 0.4% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 465 | 93.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 2 | 0.4% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 90** | 69 | 0 | 69 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 77** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 40 | 0 | 40 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 32 | 0 | 32 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 15** | 130 | 0 | 129 | **`99.23%`** | `0.0%` | `+0.0s` |
| **Route 14** | 149 | 2 | 145 | **`97.32%`** | `100.0%` | `+4.7 min` |
| **Route 22** | 3 | 2 | 0 | **`0.0%`** | `50.0%` | `+5.6 min` |
| **Route 26** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 25** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 48** | 3 | 1 | 0 | **`0.0%`** | `0.0%` | `+8.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 48** | `+8.2 min (+490.0s)` | `+8.2 min (+490s)` | 1 | `0.0%` |
| **Route 22** | `+5.6 min (+335.0s)` | `+8.1 min (+485s)` | 2 | `50.0%` |
| **Route 14** | `+4.7 min (+279.0s)` | `+4.7 min (+279s)` | 2 | `100.0%` |
| **Route 6** | `+2.2 min (+129.5s)` | `+2.2 min (+131s)` | 3 | `100.0%` |
| **Route 10** | `+1.5 min (+89.0s)` | `+1.5 min (+89s)` | 2 | `100.0%` |
| **Route 19** | `+1.2 min (+73.0s)` | `+1.2 min (+73s)` | 1 | `100.0%` |
| **Route 41** | `+1.1 min (+64.0s)` | `+1.5 min (+92s)` | 2 | `100.0%` |
| **Route 1** | `+0.1 min (+9.0s)` | `+0.1 min (+9s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| *Insufficient route frequency data in current snapshot* | - | - | - | - |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `19237358` | Route 14 | `26:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233417` | Route 8 | `05:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233420` | Route 8 | `06:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233421` | Route 8 | `07:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233424` | Route 8 | `08:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233425` | Route 8 | `09:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233428` | Route 8 | `10:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233429` | Route 8 | `11:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233432` | Route 8 | `12:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233433` | Route 8 | `13:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233436` | Route 8 | `14:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233437` | Route 8 | `15:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233440` | Route 8 | `16:09:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233441` | Route 8 | `17:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233444` | Route 8 | `18:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-07 07:00:18` | `93.37%` | `84.62%` | 498 | 163 | `+149.7s` |
| `2026-12-07 06:30:21` | `91.37%` | `81.82%` | 510 | 157 | `+65.0s` |
| `2026-12-07 06:00:19` | `87.99%` | `82.76%` | 533 | 167 | `+128.2s` |
| `2026-12-07 05:30:17` | `83.96%` | `75.44%` | 561 | 167 | `+158.9s` |
| `2026-12-07 05:00:20` | `4.92%` | `77.36%` | 122 | 192 | `+165.8s` |
| `2026-12-07 04:30:19` | `7.04%` | `69.23%` | 142 | 195 | `+226.8s` |
| `2026-12-07 04:00:17` | `8.28%` | `67.69%` | 169 | 217 | `+235.1s` |
| `2026-12-07 03:30:17` | `9.89%` | `84.0%` | 182 | 207 | `+149.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-07T07:00:18.085000+00:00`.*
