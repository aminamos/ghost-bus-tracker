# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-05T07:00:19.381000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`88.99%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`87.5%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `336` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `171` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `299` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+120.4s` (`+2.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+90.0s` (`+1.5 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 14 | 4.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 0.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 0.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 299 | 89.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 15** | 77 | 1 | 77 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 90** | 36 | 0 | 36 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 35 | 0 | 35 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 77** | 32 | 0 | 32 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 30 | 0 | 30 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 14** | 93 | 2 | 89 | **`95.7%`** | `100.0%` | `+0.9 min` |
| **Route 10** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.2 min` |
| **Route 41** | 3 | 4 | 0 | **`0.0%`** | `66.67%` | `-32.7s` |
| **Route 1** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+2.1 min` |
| **Route 22** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.5 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 48** | `+6.3 min (+380.5s)` | `+9.6 min (+578s)` | 2 | `50.0%` |
| **Route 19** | `+4.2 min (+250.0s)` | `+4.2 min (+250s)` | 2 | `100.0%` |
| **Route 28** | `+2.6 min (+157.0s)` | `+2.6 min (+157s)` | 1 | `100.0%` |
| **Route 22** | `+2.5 min (+153.0s)` | `+2.5 min (+153s)` | 2 | `100.0%` |
| **Route 1** | `+2.1 min (+127.0s)` | `+4.1 min (+247s)` | 1 | `100.0%` |
| **Route 6** | `+1.6 min (+99.0s)` | `+2.2 min (+131s)` | 3 | `100.0%` |
| **Route 10** | `+1.2 min (+70.5s)` | `+1.3 min (+79s)` | 2 | `100.0%` |
| **Route 14** | `+0.9 min (+55.5s)` | `+1.7 min (+101s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 41** | ~2.0m | ~2.0m | **`+0.0 min`** | `89.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `19233600` | Route 15 | `07:45:00` | `SCHEDULED` | Assigned vehicle 4113 is broadcasting off-schedule with no vehicle covering 19233600 |
| `19234727` | Route 14 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234728` | Route 14 | `26:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235442` | Route 8 | `06:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235445` | Route 8 | `07:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235446` | Route 8 | `08:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235449` | Route 8 | `09:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235450` | Route 8 | `10:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235453` | Route 8 | `11:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235454` | Route 8 | `12:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235457` | Route 8 | `13:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235458` | Route 8 | `14:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235461` | Route 8 | `15:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235462` | Route 8 | `16:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19235465` | Route 8 | `17:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:19` | `88.99%` | `87.5%` | 336 | 171 | `+120.4s` |
| `2026-12-05 06:30:19` | `86.42%` | `88.89%` | 346 | 166 | `+141.9s` |
| `2026-12-05 06:00:17` | `82.02%` | `70.37%` | 367 | 174 | `+147.4s` |
| `2026-12-05 05:30:17` | `76.52%` | `81.67%` | 396 | 181 | `+155.2s` |
| `2026-12-05 05:00:20` | `5.51%` | `90.57%` | 127 | 202 | `+110.8s` |
| `2026-12-05 04:30:17` | `8.28%` | `80.52%` | 157 | 202 | `+177.7s` |
| `2026-12-05 04:00:19` | `9.57%` | `65.88%` | 188 | 206 | `+254.4s` |
| `2026-12-05 03:30:18` | `11.44%` | `76.6%` | 201 | 196 | `+172.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:19.381000+00:00`.*
