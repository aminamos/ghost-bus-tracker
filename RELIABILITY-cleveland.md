# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:17.696000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`89.76%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`92.31%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `332` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `163` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `298` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+71.8s` (`+1.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+24.0s` (`+0.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 12 | 3.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 0.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 298 | 89.8% |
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
| **Route 14** | 92 | 2 | 88 | **`95.65%`** | `100.0%` | `+3.1 min` |
| **Route 25** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 28** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 1** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+1.7 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.3 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 10** | `+4.3 min (+257.0s)` | `+7.1 min (+424s)` | 2 | `50.0%` |
| **Route 14** | `+3.1 min (+184.0s)` | `+3.1 min (+184s)` | 2 | `100.0%` |
| **Route 51** | `+2.1 min (+129.0s)` | `+2.1 min (+129s)` | 1 | `100.0%` |
| **Route 1** | `+1.7 min (+102.0s)` | `+1.7 min (+102s)` | 1 | `100.0%` |
| **Route 22** | `+0.4 min (+26.0s)` | `+0.4 min (+26s)` | 2 | `100.0%` |
| **Route 41** | `+0.3 min (+16.0s)` | `+0.4 min (+24s)` | 2 | `100.0%` |
| **Route 28** | `+0.2 min (+14.0s)` | `+0.2 min (+14s)` | 1 | `100.0%` |
| **Route 6** | `+0.2 min (+9.5s)` | `+0.2 min (+10s)` | 3 | `100.0%` |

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
| `19235751` | Route 15 | `06:15:00` | `SCHEDULED` | Assigned vehicle 4061 is broadcasting off-schedule with no vehicle covering 19235751 |
| `19235744` | Route 14 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237113` | Route 8 | `06:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237116` | Route 8 | `07:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237117` | Route 8 | `08:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237120` | Route 8 | `09:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237121` | Route 8 | `10:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237124` | Route 8 | `11:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237125` | Route 8 | `12:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237128` | Route 8 | `13:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237129` | Route 8 | `14:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237132` | Route 8 | `15:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237133` | Route 8 | `16:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237136` | Route 8 | `17:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19237137` | Route 8 | `18:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:17` | `89.76%` | `92.31%` | 332 | 163 | `+71.8s` |
| `2026-12-06 06:30:18` | `86.38%` | `77.78%` | 345 | 152 | `+100.4s` |
| `2026-12-06 06:00:18` | `82.97%` | `86.67%` | 364 | 154 | `+147.1s` |
| `2026-12-06 05:30:17` | `78.15%` | `90.2%` | 389 | 157 | `+109.6s` |
| `2026-12-06 05:00:17` | `5.74%` | `84.62%` | 122 | 169 | `+1373.6s` |
| `2026-12-06 04:30:17` | `8.57%` | `85.71%` | 140 | 174 | `+128.9s` |
| `2026-12-06 04:00:17` | `8.48%` | `75.0%` | 165 | 182 | `+156.8s` |
| `2026-12-06 03:30:17` | `10.38%` | `80.26%` | 183 | 172 | `+157.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.696000+00:00`.*
