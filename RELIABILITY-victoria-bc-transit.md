# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **BC Transit (Victoria Regional Transit System)** in **Victoria, BC** (Capital Regional District, British Columbia).
> **Transit System:** BC Transit | **Location:** Victoria, BC | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:44.291000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`36.76%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`90.7%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `68` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `44` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `25` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+40.5s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+15.0s` (`+0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 39 | 57.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 4.4% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 1.5% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 25 | 36.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 31-VIC** | 3 | 1 | 2 | **`66.67%`** | `100.0%` | `+0.1 min` |
| **Route 6-VIC** | 3 | 1 | 2 | **`66.67%`** | `100.0%` | `+0.0s` |
| **Route 4-VIC** | 4 | 2 | 2 | **`50.0%`** | `50.0%` | `+0.7 min` |
| **Route 7N-VIC** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+1.9 min` |
| **Route 28-VIC** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `-16.5s` |
| **Route 15-VIC** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+0.6 min` |
| **Route 61-VIC** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+0.5 min` |
| **Route 30-VIC** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `+1.8 min` |
| **Route 24-VIC** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `+1.1 min` |
| **Route 26-VIC** | 5 | 3 | 2 | **`40.0%`** | `100.0%` | `+0.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 6A-VIC** | `+3.4 min (+201.0s)` | `+3.4 min (+201s)` | 1 | `100.0%` |
| **Route 75-VIC** | `+2.4 min (+146.5s)` | `+7.0 min (+417s)` | 2 | `0.0%` |
| **Route 7N-VIC** | `+1.9 min (+112.5s)` | `+2.0 min (+118s)` | 2 | `100.0%` |
| **Route 30-VIC** | `+1.8 min (+105.0s)` | `+1.8 min (+105s)` | 1 | `100.0%` |
| **Route 25-VIC** | `+1.4 min (+83.0s)` | `+2.5 min (+147s)` | 2 | `100.0%` |
| **Route 95-VIC** | `+1.3 min (+78.7s)` | `+2.2 min (+134s)` | 3 | `100.0%` |
| **Route 24-VIC** | `+1.1 min (+69.0s)` | `+1.1 min (+69s)` | 1 | `100.0%` |
| **Route 72A-VIC** | `+1.0 min (+58.5s)` | `+1.6 min (+96s)` | 2 | `100.0%` |
| **Route 26-VIC** | `+0.9 min (+51.3s)` | `+1.7 min (+104s)` | 3 | `100.0%` |
| **Route 4-VIC** | `+0.7 min (+43.0s)` | `+3.5 min (+209s)` | 2 | `50.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 26-VIC** | ~31.0m | ~31.0m | **`+0.0 min`** | `97.2 / 100` |
| **Route 11-VIC** | ~45.0m | ~45.0m | **`+0.0 min`** | `98.4 / 100` |
| **Route 11-VIC** | ~44.0m | ~44.0m | **`+0.0 min`** | `98.3 / 100` |
| **Route 95-VIC** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.4 / 100` |
| **Route 28-VIC** | ~40.0m | ~40.0m | **`+0.0 min`** | `99.3 / 100` |
| **Route 72A-VIC** | ~60.0m | ~60.0m | **`+0.0 min`** | `99.0 / 100` |
| **Route 61-VIC** | ~46.0m | ~46.0m | **`+0.0 min`** | `99.0 / 100` |
| **Route 14-VIC** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.6 / 100` |
| **Route 14-VIC** | ~32.0m | ~32.0m | **`+0.0 min`** | `99.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `11908247:14556285:16930010` | Route 7N-VIC | `24:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11909144:14550529:14592131` | Route 28-VIC | `24:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910080:14559419:16932242` | Route 31-VIC | `24:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11908253:14555650:16930675` | Route 21N-VIC | `24:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910696:14580084:14594510` | Route 4-VIC | `24:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11911069:14562338:14591903` | Route 15-VIC | `24:29:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11909677:14567616:16930249` | Route 6-VIC | `24:29:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910755:14573087:14591092` | Route 4-VIC | `24:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11909679:14533053:16931315` | Route 6-VIC | `24:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910912:14547134:16930120` | Route 15-VIC | `24:28:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11911259:14556995:14827543` | Route 95-VIC | `24:32:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910256:14587051:16932378` | Route 61-VIC | `24:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11909143:14542318:14591288` | Route 28-VIC | `24:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11909827:14561230:16932119` | Route 24-VIC | `24:31:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910911:14588345:14592832` | Route 26-VIC | `24:26:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:44` | `36.76%` | `90.7%` | 68 | 44 | `+40.5s` |
| `2026-12-25 06:30:50` | `54.17%` | `95.45%` | 96 | 47 | `+52.5s` |
| `2026-12-25 06:00:41` | `63.64%` | `91.67%` | 132 | 50 | `+53.8s` |
| `2026-12-25 05:30:42` | `66.25%` | `92.59%` | 160 | 59 | `+46.6s` |
| `2026-12-25 05:01:25` | `63.24%` | `83.82%` | 185 | 75 | `+80.8s` |
| `2026-12-25 04:30:36` | `65.24%` | `86.3%` | 210 | 85 | `+76.9s` |
| `2026-12-25 04:00:36` | `64.73%` | `94.12%` | 241 | 89 | `+30.7s` |
| `2026-12-25 03:30:43` | `65.19%` | `89.36%` | 270 | 100 | `+54.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:44.291000+00:00`.*
