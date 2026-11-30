# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-30T07:00:21.143000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`93.19%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`61.54%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `499` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `177` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `465` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+346.6s` (`+5.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+91.0s` (`+1.5 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 8 | 1.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 0.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 0.2% |
| 🔴 **Severe Delay** | Over 15m late | 3 | 0.6% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 465 | 93.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 90** | 69 | 0 | 69 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 77** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 40 | 0 | 40 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 32 | 0 | 32 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 15** | 130 | 1 | 129 | **`99.23%`** | `100.0%` | `+1.1 min` |
| **Route 14** | 148 | 2 | 144 | **`97.3%`** | `0.0%` | `+0.0s` |
| **Route 1** | 3 | 2 | 1 | **`33.33%`** | `100.0%` | `-11.0s` |
| **Route 10** | 4 | 2 | 0 | **`0.0%`** | `50.0%` | `+1.4 min` |
| **Route 22** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+18.8 min` |
| **Route 51** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `-51.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 22** | `+18.8 min (+1130.0s)` | `+21.3 min (+1280s)` | 1 | `0.0%` |
| **Route 19** | `+14.2 min (+855.0s)` | `+16.5 min (+990s)` | 1 | `0.0%` |
| **Route 6** | `+3.2 min (+193.0s)` | `+3.2 min (+193s)` | 3 | `100.0%` |
| **Route 10** | `+1.4 min (+84.5s)` | `+4.8 min (+288s)` | 2 | `50.0%` |
| **Route 41** | `+1.4 min (+82.0s)` | `+1.5 min (+91s)` | 2 | `100.0%` |
| **Route 15** | `+1.1 min (+63.0s)` | `+1.1 min (+63s)` | 1 | `100.0%` |
| **Route 28** | `+0.1 min (+9.0s)` | `+0.1 min (+9s)` | 1 | `100.0%` |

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
| `19236864` | Route 1 | `06:15:00` | `SCHEDULED` | Assigned vehicle 4113 is broadcasting off-schedule with no vehicle covering 19236864 |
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
| `2026-11-30 07:00:21` | `93.19%` | `61.54%` | 499 | 177 | `+346.6s` |
| `2026-11-30 06:30:18` | `90.17%` | `53.12%` | 519 | 166 | `+486.1s` |
| `2026-11-30 06:00:17` | `86.56%` | `42.86%` | 543 | 165 | `+677.3s` |
| `2026-11-30 05:30:17` | `83.99%` | `55.88%` | 562 | 175 | `+442.7s` |
| `2026-11-30 05:00:17` | `7.63%` | `69.23%` | 118 | 193 | `+2263.0s` |
| `2026-11-30 04:30:19` | `9.22%` | `75.36%` | 141 | 198 | `+142.8s` |
| `2026-11-30 04:00:19` | `9.64%` | `78.69%` | 166 | 208 | `+179.4s` |
| `2026-11-30 03:30:17` | `10.61%` | `80.82%` | 179 | 182 | `+992.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-30T07:00:21.143000+00:00`.*
