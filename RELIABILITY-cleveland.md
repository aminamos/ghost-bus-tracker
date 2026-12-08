# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-08T07:00:19.721000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`91.5%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`94.12%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `506` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `207` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `463` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+71.4s` (`+1.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+35.0s` (`+0.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 16 | 3.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 0.2% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 463 | 91.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 90** | 69 | 0 | 69 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 77** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 40 | 0 | 40 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 32 | 0 | 32 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 14** | 148 | 1 | 145 | **`97.97%`** | `100.0%` | `+0.3 min` |
| **Route 15** | 131 | 2 | 127 | **`96.95%`** | `100.0%` | `+3.1 min` |
| **Route 41** | 3 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.3 min` |
| **Route 10** | 5 | 3 | 0 | **`0.0%`** | `50.0%` | `+4.2 min` |
| **Route 19** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+4.2 min` |
| **Route 3** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+1.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19** | `+4.2 min (+252.0s)` | `+4.2 min (+252s)` | 2 | `100.0%` |
| **Route 10** | `+4.2 min (+251.0s)` | `+7.1 min (+428s)` | 3 | `50.0%` |
| **Route 15** | `+3.1 min (+185.0s)` | `+3.1 min (+185s)` | 2 | `100.0%` |
| **Route 3** | `+1.9 min (+111.0s)` | `+1.9 min (+111s)` | 1 | `100.0%` |
| **Route 6** | `+1.0 min (+58.5s)` | `+2.2 min (+130s)` | 3 | `100.0%` |
| **Route 22** | `+0.3 min (+21.0s)` | `+0.3 min (+21s)` | 2 | `100.0%` |
| **Route 48** | `+0.3 min (+18.5s)` | `+1.2 min (+75s)` | 2 | `100.0%` |
| **Route 14** | `+0.3 min (+18.0s)` | `+0.3 min (+18s)` | 1 | `100.0%` |
| **Route 1** | `+0.3 min (+18.0s)` | `+0.3 min (+18s)` | 1 | `100.0%` |
| **Route 41** | `+0.3 min (+16.0s)` | `+0.7 min (+39s)` | 4 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 41** | ~2.0m | ~2.0m | **`+0.0 min`** | `98.3 / 100` |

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
| `2026-12-08 07:00:19` | `91.5%` | `94.12%` | 506 | 207 | `+71.4s` |
| `2026-12-08 06:30:21` | `90.27%` | `80.77%` | 514 | 202 | `+136.9s` |
| `2026-12-08 06:00:18` | `87.62%` | `86.96%` | 533 | 204 | `+144.1s` |
| `2026-12-08 05:30:21` | `81.8%` | `82.76%` | 566 | 217 | `+1312.8s` |
| `2026-12-08 05:00:21` | `8.0%` | `78.18%` | 125 | 242 | `+120.9s` |
| `2026-12-08 04:30:20` | `7.89%` | `86.57%` | 152 | 250 | `+113.4s` |
| `2026-12-08 04:00:17` | `9.63%` | `76.25%` | 187 | 242 | `+188.8s` |
| `2026-12-08 03:30:19` | `11.11%` | `84.62%` | 198 | 222 | `+115.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:19.721000+00:00`.*
