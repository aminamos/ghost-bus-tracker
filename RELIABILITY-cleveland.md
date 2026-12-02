# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-02T07:00:17.777000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`92.4%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`73.33%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `500` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `162` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `462` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+139.1s` (`+2.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+127.0s` (`+2.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 11 | 2.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 0.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 0.6% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 462 | 92.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 90** | 69 | 0 | 69 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 77** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 40 | 0 | 40 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 32 | 0 | 32 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 15** | 130 | 1 | 128 | **`98.46%`** | `100.0%` | `+2.8 min` |
| **Route 14** | 149 | 2 | 143 | **`95.97%`** | `100.0%` | `+1.8 min` |
| **Route 41** | 3 | 4 | 0 | **`0.0%`** | `100.0%` | `+2.0 min` |
| **Route 48** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `-50.0s` |
| **Route 19** | 2 | 1 | 0 | **`0.0%`** | `50.0%` | `+3.0 min` |
| **Route 22** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 6** | `+6.2 min (+372.5s)` | `+9.2 min (+552s)` | 3 | `50.0%` |
| **Route 51** | `+3.9 min (+232.0s)` | `+5.6 min (+337s)` | 1 | `50.0%` |
| **Route 19** | `+3.0 min (+177.0s)` | `+5.2 min (+312s)` | 1 | `50.0%` |
| **Route 15** | `+2.8 min (+167.0s)` | `+2.8 min (+167s)` | 1 | `100.0%` |
| **Route 41** | `+2.0 min (+117.7s)` | `+2.8 min (+170s)` | 4 | `100.0%` |
| **Route 14** | `+1.8 min (+109.0s)` | `+1.8 min (+109s)` | 2 | `100.0%` |
| **Route 28** | `+0.1 min (+9.0s)` | `+0.1 min (+9s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 41** | ~2.0m | ~2.0m | **`+0.0 min`** | `35.4 / 100` |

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
| `2026-12-02 07:00:17` | `92.4%` | `73.33%` | 500 | 162 | `+139.1s` |
| `2026-12-02 06:30:18` | `89.75%` | `77.78%` | 517 | 172 | `+5242.2s` |
| `2026-12-02 06:00:18` | `87.97%` | `80.95%` | 532 | 177 | `+50.9s` |
| `2026-12-02 05:30:19` | `82.38%` | `87.27%` | 562 | 202 | `-837.7s` |
| `2026-12-02 05:00:18` | `8.06%` | `80.39%` | 124 | 225 | `+61.6s` |
| `2026-12-02 04:30:18` | `7.74%` | `73.68%` | 155 | 227 | `-484.3s` |
| `2026-12-02 04:00:20` | `10.87%` | `67.07%` | 184 | 220 | `+195.9s` |
| `2026-12-02 03:30:17` | `10.5%` | `76.4%` | 200 | 204 | `+160.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-02T07:00:17.777000+00:00`.*
