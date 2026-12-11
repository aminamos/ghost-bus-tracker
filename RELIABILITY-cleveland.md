# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-11T07:00:17.689000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`93.34%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`78.57%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `646` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `178` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `603` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+64.2s` (`+1.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+54.0s` (`+0.9 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 11 | 1.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 0.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 603 | 93.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 90** | 69 | 0 | 69 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 77** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 40 | 0 | 40 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 32 | 0 | 32 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 251** | 6 | 0 | 6 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 15** | 130 | 1 | 128 | **`98.46%`** | `100.0%` | `+0.0 min` |
| **Route 14** | 150 | 2 | 144 | **`96.0%`** | `100.0%` | `+2.3 min` |
| **Route 3** | 71 | 1 | 68 | **`95.77%`** | `0.0%` | `+0.0s` |
| **Route 26** | 70 | 2 | 66 | **`94.29%`** | `0.0%` | `+0.0s` |
| **Route 41** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+2.5 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19** | `+4.1 min (+246.0s)` | `+4.1 min (+246s)` | 2 | `100.0%` |
| **Route 6** | `+2.6 min (+156.5s)` | `+3.1 min (+186s)` | 3 | `100.0%` |
| **Route 41** | `+2.5 min (+149.7s)` | `+3.9 min (+236s)` | 3 | `100.0%` |
| **Route 14** | `+2.3 min (+137.5s)` | `+3.0 min (+180s)` | 2 | `100.0%` |
| **Route 1** | `+0.2 min (+13.0s)` | `+0.2 min (+13s)` | 1 | `100.0%` |
| **Route 28** | `+0.1 min (+9.0s)` | `+0.1 min (+9s)` | 1 | `100.0%` |
| **Route 15** | `+0.0 min (+1.0s)` | `+0.0 min (+1s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 41** | ~2.0m | ~2.0m | **`+0.0 min`** | `5.4 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `19234727` | Route 14 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234728` | Route 14 | `26:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232802` | Route 3 | `03:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232807` | Route 3 | `04:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232814` | Route 3 | `06:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232825` | Route 3 | `07:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232835` | Route 3 | `08:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232845` | Route 3 | `09:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232855` | Route 3 | `11:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232864` | Route 3 | `12:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232876` | Route 3 | `13:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232887` | Route 3 | `15:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232899` | Route 3 | `16:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232805` | Route 3 | `04:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232811` | Route 3 | `05:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-11 07:00:17` | `93.34%` | `78.57%` | 646 | 178 | `+64.2s` |
| `2026-12-11 06:30:18` | `91.53%` | `83.87%` | 661 | 186 | `+103.0s` |
| `2026-12-11 06:00:17` | `89.57%` | `87.5%` | 681 | 185 | `+122.5s` |
| `2026-12-11 05:30:21` | `86.04%` | `84.62%` | 709 | 197 | `+108.0s` |
| `2026-12-11 05:00:17` | `10.29%` | `92.59%` | 136 | 226 | `+91.6s` |
| `2026-12-11 04:30:19` | `10.62%` | `89.39%` | 160 | 224 | `+98.1s` |
| `2026-12-11 04:00:18` | `14.08%` | `80.77%` | 206 | 220 | `+186.7s` |
| `2026-12-11 03:30:17` | `15.18%` | `80.9%` | 224 | 203 | `+138.2s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-11T07:00:17.689000+00:00`.*
