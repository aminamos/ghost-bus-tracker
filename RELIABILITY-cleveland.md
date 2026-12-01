# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-01T07:00:17.674000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`91.87%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`72.22%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `504` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `201` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `463` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+3967.2s` (`+66.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+98.5s` (`+1.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 13 | 2.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 0.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 0.6% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 0.2% |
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
| **Route 15** | 131 | 1 | 128 | **`97.71%`** | `50.0%` | `+575.7 min` |
| **Route 14** | 150 | 2 | 144 | **`96.0%`** | `100.0%` | `+0.5 min` |
| **Route 48** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `+7.2 min` |
| **Route 41** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+2.1 min` |
| **Route 10** | 4 | 3 | 0 | **`0.0%`** | `100.0%` | `+4.1 min` |
| **Route 19** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 15** | `+575.7 min (+34540.0s)` | `+1149.8 min (+68985s)` | 1 | `50.0%` |
| **Route 48** | `+7.2 min (+435.0s)` | `+9.2 min (+552s)` | 2 | `0.0%` |
| **Route 10** | `+4.1 min (+247.0s)` | `+4.1 min (+247s)` | 3 | `100.0%` |
| **Route 26** | `+3.0 min (+177.0s)` | `+5.5 min (+327s)` | 2 | `50.0%` |
| **Route 6** | `+2.6 min (+159.0s)` | `+4.2 min (+250s)` | 3 | `100.0%` |
| **Route 41** | `+2.1 min (+123.3s)` | `+3.4 min (+206s)` | 3 | `100.0%` |
| **Route 51** | `+1.7 min (+102.0s)` | `+1.7 min (+102s)` | 1 | `100.0%` |
| **Route 19** | `+1.2 min (+70.0s)` | `+1.2 min (+70s)` | 2 | `100.0%` |
| **Route 14** | `+0.5 min (+31.0s)` | `+1.6 min (+94s)` | 2 | `100.0%` |
| **Route 22** | `+0.3 min (+17.0s)` | `+0.3 min (+17s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 41** | ~2.0m | ~2.0m | **`+0.0 min`** | `31.2 / 100` |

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
| `2026-12-01 07:00:17` | `91.87%` | `72.22%` | 504 | 201 | `+3967.2s` |
| `2026-12-01 06:00:19` | `88.3%` | `95.0%` | 530 | 194 | `+48.4s` |
| `2026-12-01 05:30:21` | `81.71%` | `94.74%` | 563 | 214 | `+110.2s` |
| `2026-12-01 04:30:20` | `7.14%` | `72.5%` | 154 | 234 | `+186.1s` |
| `2026-12-01 04:00:20` | `11.35%` | `72.84%` | 185 | 239 | `+196.7s` |
| `2026-12-01 03:30:21` | `11.33%` | `83.15%` | 203 | 216 | `+123.9s` |
| `2026-12-01 03:00:17` | `13.68%` | `79.01%` | 234 | 224 | `+135.3s` |
| `2026-12-01 02:30:18` | `15.06%` | `88.64%` | 239 | 234 | `+88.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-01T07:00:17.674000+00:00`.*
