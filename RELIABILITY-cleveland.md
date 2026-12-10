# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-10T07:00:19.610000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`93.65%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`93.75%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `646` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `168` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `605` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+130.5s` (`+2.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+128.0s` (`+2.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 15 | 2.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 0.2% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 605 | 93.7% |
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
| **Route 15** | 131 | 1 | 128 | **`97.71%`** | `100.0%` | `+3.6 min` |
| **Route 14** | 150 | 2 | 144 | **`96.0%`** | `100.0%` | `+3.5 min` |
| **Route 3** | 71 | 1 | 68 | **`95.77%`** | `0.0%` | `+0.0s` |
| **Route 26** | 71 | 2 | 68 | **`95.77%`** | `100.0%` | `+1.7 min` |
| **Route 48** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+6.0 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 48** | `+6.0 min (+363.0s)` | `+6.0 min (+363s)` | 2 | `0.0%` |
| **Route 15** | `+3.6 min (+216.0s)` | `+3.6 min (+216s)` | 1 | `100.0%` |
| **Route 14** | `+3.5 min (+207.0s)` | `+3.9 min (+232s)` | 2 | `100.0%` |
| **Route 10** | `+3.1 min (+187.0s)` | `+3.1 min (+187s)` | 2 | `100.0%` |
| **Route 1** | `+2.9 min (+176.0s)` | `+2.9 min (+176s)` | 1 | `100.0%` |
| **Route 22** | `+1.9 min (+115.0s)` | `+1.9 min (+115s)` | 2 | `100.0%` |
| **Route 26** | `+1.7 min (+101.0s)` | `+1.7 min (+101s)` | 2 | `100.0%` |
| **Route 6** | `+1.7 min (+99.5s)` | `+3.1 min (+189s)` | 3 | `100.0%` |
| **Route 41** | `+1.3 min (+79.7s)` | `+2.4 min (+141s)` | 3 | `100.0%` |
| **Route 19** | `+1.1 min (+69.0s)` | `+1.1 min (+69s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 41** | ~2.0m | ~2.0m | **`+0.0 min`** | `48.8 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `19234727` | Route 14 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234728` | Route 14 | `26:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19480160` | Route 26 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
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

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:19` | `93.65%` | `93.75%` | 646 | 168 | `+130.5s` |
| `2026-12-10 06:30:18` | `91.54%` | `83.33%` | 662 | 177 | `+2643.7s` |
| `2026-12-10 06:00:18` | `88.74%` | `70.97%` | 684 | 184 | `+4838.7s` |
| `2026-12-10 05:30:18` | `84.62%` | `85.0%` | 715 | 200 | `+1210.2s` |
| `2026-12-10 05:00:18` | `7.91%` | `83.33%` | 139 | 220 | `+779.5s` |
| `2026-12-10 04:30:19` | `10.24%` | `82.86%` | 166 | 218 | `+154.8s` |
| `2026-12-10 04:00:19` | `15.42%` | `79.45%` | 201 | 227 | `+168.6s` |
| `2026-12-10 03:30:17` | `15.91%` | `81.61%` | 220 | 212 | `+115.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:19.610000+00:00`.*
