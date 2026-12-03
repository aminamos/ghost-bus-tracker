# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-03T07:00:21.162000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`91.87%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`68.75%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `504` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `186` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `463` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+101.1s` (`+1.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+60.5s` (`+1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 11 | 2.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 0.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 0.4% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 463 | 91.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 90** | 69 | 0 | 69 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 77** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 40 | 0 | 40 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 32 | 0 | 32 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 15** | 130 | 1 | 128 | **`98.46%`** | `100.0%` | `+1.4 min` |
| **Route 14** | 150 | 2 | 144 | **`96.0%`** | `100.0%` | `+0.9 min` |
| **Route 19** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `-65.0s` |
| **Route 10** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 1** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `-88.0s` |
| **Route 26** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 48** | `+8.3 min (+498.5s)` | `+9.1 min (+547s)` | 2 | `0.0%` |
| **Route 6** | `+3.2 min (+191.0s)` | `+4.2 min (+252s)` | 3 | `100.0%` |
| **Route 41** | `+1.4 min (+86.7s)` | `+3.2 min (+191s)` | 3 | `100.0%` |
| **Route 15** | `+1.4 min (+86.0s)` | `+1.4 min (+86s)` | 1 | `100.0%` |
| **Route 14** | `+0.9 min (+56.0s)` | `+1.7 min (+104s)` | 2 | `100.0%` |
| **Route 10** | `+0.5 min (+30.0s)` | `+1.2 min (+71s)` | 2 | `100.0%` |
| **Route 28** | `+0.2 min (+12.0s)` | `+0.2 min (+12s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 41** | ~2.0m | ~2.0m | **`+0.0 min`** | `28.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `19234727` | Route 14 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234728` | Route 14 | `26:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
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

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-03 07:00:21` | `91.87%` | `68.75%` | 504 | 186 | `+101.1s` |
| `2026-12-03 06:30:18` | `90.45%` | `81.48%` | 513 | 186 | `+145.4s` |
| `2026-12-03 06:00:17` | `88.3%` | `86.36%` | 530 | 192 | `+97.9s` |
| `2026-12-03 05:00:19` | `6.5%` | `94.23%` | 123 | 226 | `+121.5s` |
| `2026-12-03 04:30:19` | `7.69%` | `83.33%` | 143 | 226 | `+580.9s` |
| `2026-12-03 04:00:17` | `11.48%` | `73.33%` | 183 | 227 | `+300.0s` |
| `2026-12-03 03:30:19` | `10.84%` | `82.56%` | 203 | 207 | `+150.4s` |
| `2026-12-03 03:00:19` | `13.79%` | `81.82%` | 232 | 215 | `+282.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T07:00:21.162000+00:00`.*
