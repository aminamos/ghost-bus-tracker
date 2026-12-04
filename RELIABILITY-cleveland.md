# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-04T07:00:19.232000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`91.67%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`76.47%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `504` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `172` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `462` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+164.4s` (`+2.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+71.0s` (`+1.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 13 | 2.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 0.8% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 462 | 91.7% |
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
| **Route 14** | 149 | 2 | 143 | **`95.97%`** | `100.0%` | `+1.1 min` |
| **Route 10** | 5 | 3 | 0 | **`0.0%`** | `50.0%` | `+3.7 min` |
| **Route 41** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+1.6 min` |
| **Route 19** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+4.2 min` |
| **Route 22** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+7.7 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 22** | `+7.7 min (+462.0s)` | `+10.2 min (+612s)` | 2 | `0.0%` |
| **Route 48** | `+5.1 min (+304.5s)` | `+9.2 min (+551s)` | 2 | `50.0%` |
| **Route 19** | `+4.2 min (+254.0s)` | `+4.2 min (+254s)` | 2 | `100.0%` |
| **Route 10** | `+3.7 min (+222.5s)` | `+6.2 min (+372s)` | 3 | `50.0%` |
| **Route 41** | `+1.6 min (+98.7s)` | `+4.3 min (+259s)` | 3 | `100.0%` |
| **Route 15** | `+1.4 min (+87.0s)` | `+1.4 min (+87s)` | 1 | `100.0%` |
| **Route 6** | `+1.1 min (+69.0s)` | `+1.2 min (+71s)` | 3 | `100.0%` |
| **Route 14** | `+1.1 min (+64.0s)` | `+1.1 min (+64s)` | 2 | `100.0%` |
| **Route 28** | `+0.2 min (+15.0s)` | `+0.2 min (+15s)` | 1 | `100.0%` |
| **Route 1** | `+0.2 min (+10.0s)` | `+0.2 min (+10s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 41** | ~2.0m | ~2.0m | **`+0.0 min`** | `0.0 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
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
| `19233444` | Route 8 | `18:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-04 07:00:19` | `91.67%` | `76.47%` | 504 | 172 | `+164.4s` |
| `2026-12-04 06:30:19` | `90.29%` | `88.46%` | 515 | 182 | `+114.3s` |
| `2026-12-04 06:00:17` | `87.78%` | `91.3%` | 532 | 193 | `+120.4s` |
| `2026-12-04 05:30:19` | `82.97%` | `90.74%` | 558 | 211 | `+108.3s` |
| `2026-12-04 05:00:17` | `6.5%` | `90.38%` | 123 | 239 | `+133.0s` |
| `2026-12-04 04:30:17` | `7.19%` | `82.67%` | 153 | 233 | `+153.9s` |
| `2026-12-04 04:00:17` | `10.42%` | `75.0%` | 192 | 221 | `+173.4s` |
| `2026-12-04 03:30:19` | `10.78%` | `83.95%` | 204 | 209 | `+899.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T07:00:19.232000+00:00`.*
