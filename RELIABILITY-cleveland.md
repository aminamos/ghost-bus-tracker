# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-12T07:00:21.602000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`91.29%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`86.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `425` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `166` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `388` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+138.9s` (`+2.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+116.0s` (`+1.9 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 13 | 3.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 0.5% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 388 | 91.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 15** | 77 | 1 | 77 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 90** | 36 | 0 | 36 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 11** | 35 | 0 | 35 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 77** | 32 | 0 | 32 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 8** | 30 | 0 | 30 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 3** | 48 | 1 | 46 | **`95.83%`** | `100.0%` | `+1.9 min` |
| **Route 14** | 93 | 2 | 89 | **`95.7%`** | `50.0%` | `+4.2 min` |
| **Route 26** | 46 | 2 | 43 | **`93.48%`** | `0.0%` | `N/A` |
| **Route 10** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.0 min` |
| **Route 41** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+2.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 66** | `+10.7 min (+639.0s)` | `+10.7 min (+639s)` | 1 | `0.0%` |
| **Route 14** | `+4.2 min (+251.0s)` | `+6.7 min (+399s)` | 2 | `50.0%` |
| **Route 41** | `+2.9 min (+175.3s)` | `+3.7 min (+224s)` | 3 | `100.0%` |
| **Route 10** | `+2.0 min (+121.0s)` | `+2.0 min (+121s)` | 2 | `100.0%` |
| **Route 3** | `+1.9 min (+116.0s)` | `+1.9 min (+116s)` | 1 | `100.0%` |
| **Route 6** | `+1.6 min (+98.0s)` | `+2.0 min (+119s)` | 3 | `100.0%` |
| **Route 48** | `+1.1 min (+68.0s)` | `+1.1 min (+68s)` | 2 | `100.0%` |
| **Route 1** | `+0.7 min (+42.0s)` | `+0.7 min (+42s)` | 1 | `100.0%` |
| **Route 28** | `-0.3 min (-21.0s)` | `-0.3 min (-21s)` | 1 | `100.0%` |
| **Route 51** | `-0.8 min (-46.0s)` | `-0.8 min (-46s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 41** | ~2.0m | ~2.0m | **`+0.0 min`** | `57.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `19233600` | Route 15 | `07:45:00` | `SCHEDULED` | Assigned vehicle 4198 is broadcasting off-schedule with no vehicle covering 19233600 |
| `19232936` | Route 3 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234727` | Route 14 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234728` | Route 14 | `26:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236163` | Route 3 | `03:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236168` | Route 3 | `04:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236174` | Route 3 | `06:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236181` | Route 3 | `07:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236193` | Route 3 | `09:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236204` | Route 3 | `10:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236216` | Route 3 | `12:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236228` | Route 3 | `13:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236240` | Route 3 | `15:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236252` | Route 3 | `16:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19236262` | Route 3 | `18:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-13 06:00:52` | `86.37%` | `82.76%` | 455 | 140 | `+222.3s` |
| `2026-12-13 05:30:38` | `82.08%` | `88.68%` | 480 | 145 | `+132.1s` |
| `2026-12-13 05:00:18` | `10.16%` | `68.33%` | 128 | 162 | `+2474.3s` |
| `2026-12-13 04:30:18` | `13.21%` | `65.82%` | 159 | 168 | `+317.7s` |
| `2026-12-13 04:00:19` | `13.81%` | `80.0%` | 181 | 167 | `+199.9s` |
| `2026-12-13 03:30:19` | `15.61%` | `78.31%` | 205 | 163 | `+208.9s` |
| `2026-12-13 03:00:19` | `18.72%` | `80.77%` | 219 | 165 | `+171.3s` |
| `2026-12-13 02:30:19` | `20.35%` | `73.81%` | 231 | 174 | `+214.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T07:00:21.602000+00:00`.*
